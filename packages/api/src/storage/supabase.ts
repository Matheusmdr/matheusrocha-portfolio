import type { MediaKind } from "@site-servicos/db";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const DEFAULT_STORAGE_BUCKET = "site-assets";
export const MAX_MEDIA_SIZE_BYTES = 10 * 1024 * 1024;

export const ALLOWED_MEDIA_MIME_TYPES = [
	"image/webp",
	"image/png",
	"image/jpeg",
	"image/avif",
	"image/svg+xml",
	"application/pdf",
] as const;

export type AllowedMediaMimeType = (typeof ALLOWED_MEDIA_MIME_TYPES)[number];

export type SupabaseStorageConfig = {
	SUPABASE_URL?: string;
	SUPABASE_ANON_KEY?: string;
	SUPABASE_SERVICE_ROLE_KEY?: string;
	SUPABASE_STORAGE_BUCKET?: string;
};

export type StorageFailure = {
	ok: false;
	reason: "NOT_CONFIGURED" | "STORAGE_ERROR";
	message: string;
};

export type SignedUploadResult =
	| {
			ok: true;
			bucket: string;
			path: string;
			signedUrl: string;
			token: string;
			publicUrl: string | null;
	  }
	| StorageFailure;

export type SignedDownloadResult =
	| {
			ok: true;
			bucket: string;
			path: string;
			signedUrl: string;
			expiresInSeconds: number;
	  }
	| StorageFailure;

export type UploadBufferResult =
	| {
			ok: true;
			bucket: string;
			path: string;
			publicUrl: string | null;
	  }
	| StorageFailure;

export type RemoveObjectsResult =
	| {
			ok: true;
			bucket: string;
			removedCount: number;
	  }
	| StorageFailure;

const KIND_FOLDER_MAP: Record<MediaKind, string> = {
	"case-cover": "cases/covers",
	"case-gallery": "cases/gallery",
	"service-visual": "services",
	"briefing-attachment": "briefings",
	"og-image": "og",
};

function sanitizeFileName(fileName: string): string {
	const trimmed = fileName.trim();
	const lastDot = trimmed.lastIndexOf(".");
	const base = lastDot > 0 ? trimmed.slice(0, lastDot) : trimmed;
	const ext = lastDot > 0 ? trimmed.slice(lastDot + 1).toLowerCase() : "";

	const safeBase = base
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9-_]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 64);

	const safeExt = ext.replace(/[^a-z0-9]/g, "").slice(0, 10);
	const normalizedBase = safeBase || "arquivo";

	return safeExt ? `${normalizedBase}.${safeExt}` : normalizedBase;
}

function sanitizeFolder(folder?: string): string | null {
	if (!folder) {
		return null;
	}
	const cleaned = folder
		.split("/")
		.map((segment) =>
			segment
				.trim()
				.toLowerCase()
				.replace(/[^a-z0-9-_]/g, ""),
		)
		.filter(
			(segment) => segment.length > 0 && segment !== "." && segment !== "..",
		)
		.join("/");

	return cleaned || null;
}

export class SupabaseStorageService {
	public readonly isConfigured: boolean;
	public readonly hasServiceRole: boolean;
	public readonly bucket: string;
	private readonly client: SupabaseClient | null;

	constructor(config: SupabaseStorageConfig) {
		const url = config.SUPABASE_URL?.trim();
		const serviceRoleKey = config.SUPABASE_SERVICE_ROLE_KEY?.trim();
		const anonKey = config.SUPABASE_ANON_KEY?.trim();
		const apiKey = serviceRoleKey || anonKey;

		this.bucket =
			config.SUPABASE_STORAGE_BUCKET?.trim() || DEFAULT_STORAGE_BUCKET;
		this.hasServiceRole = Boolean(url && serviceRoleKey);
		this.isConfigured = Boolean(url && apiKey);

		this.client =
			url && apiKey
				? createClient(url, apiKey, {
						auth: {
							persistSession: false,
							autoRefreshToken: false,
						},
					})
				: null;
	}

	buildPath(kind: MediaKind, fileName: string, folder?: string): string {
		const baseFolder = KIND_FOLDER_MAP[kind];
		const customFolder = sanitizeFolder(folder);
		const safeName = sanitizeFileName(fileName);
		const uniquePrefix = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
		const parts = [
			baseFolder,
			customFolder,
			`${uniquePrefix}-${safeName}`,
		].filter(Boolean);
		return parts.join("/");
	}

	getPublicUrl(storagePath: string, bucketOverride?: string): string | null {
		if (!this.client) {
			return null;
		}
		const targetBucket = bucketOverride?.trim() || this.bucket;
		const { data } = this.client.storage
			.from(targetBucket)
			.getPublicUrl(storagePath);
		return data.publicUrl;
	}

	async createSignedUploadUrl(params: {
		path: string;
		bucket?: string;
		upsert?: boolean;
		isPublic?: boolean;
	}): Promise<SignedUploadResult> {
		if (!this.client) {
			return {
				ok: false,
				reason: "NOT_CONFIGURED",
				message:
					"Supabase Storage não configurado. Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY (ou SUPABASE_ANON_KEY) no .env.",
			};
		}

		const targetBucket = params.bucket?.trim() || this.bucket;
		const { data, error } = await this.client.storage
			.from(targetBucket)
			.createSignedUploadUrl(params.path, {
				upsert: params.upsert ?? false,
			});

		if (error || !data) {
			return {
				ok: false,
				reason: "STORAGE_ERROR",
				message:
					error?.message ??
					"Falha ao gerar URL assinada de upload no Supabase.",
			};
		}

		return {
			ok: true,
			bucket: targetBucket,
			path: data.path,
			signedUrl: data.signedUrl,
			token: data.token,
			publicUrl:
				params.isPublic === false
					? null
					: this.getPublicUrl(data.path, targetBucket),
		};
	}

	async createSignedDownloadUrl(params: {
		path: string;
		bucket?: string;
		expiresInSeconds?: number;
	}): Promise<SignedDownloadResult> {
		if (!this.client) {
			return {
				ok: false,
				reason: "NOT_CONFIGURED",
				message:
					"Supabase Storage não configurado. Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.",
			};
		}

		const targetBucket = params.bucket?.trim() || this.bucket;
		const expiresInSeconds = params.expiresInSeconds ?? 300;
		const { data, error } = await this.client.storage
			.from(targetBucket)
			.createSignedUrl(params.path, expiresInSeconds);

		if (error || !data) {
			return {
				ok: false,
				reason: "STORAGE_ERROR",
				message:
					error?.message ??
					"Falha ao gerar URL assinada de download no Supabase.",
			};
		}

		return {
			ok: true,
			bucket: targetBucket,
			path: params.path,
			signedUrl: data.signedUrl,
			expiresInSeconds,
		};
	}

	async uploadBuffer(params: {
		path: string;
		data: ArrayBuffer | Uint8Array;
		contentType: string;
		bucket?: string;
		upsert?: boolean;
		isPublic?: boolean;
	}): Promise<UploadBufferResult> {
		if (!this.client) {
			return {
				ok: false,
				reason: "NOT_CONFIGURED",
				message:
					"Supabase Storage não configurado. Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.",
			};
		}

		const targetBucket = params.bucket?.trim() || this.bucket;
		const { data, error } = await this.client.storage
			.from(targetBucket)
			.upload(params.path, params.data, {
				contentType: params.contentType,
				upsert: params.upsert ?? false,
			});

		if (error || !data) {
			return {
				ok: false,
				reason: "STORAGE_ERROR",
				message:
					error?.message ?? "Falha ao enviar arquivo ao Supabase Storage.",
			};
		}

		return {
			ok: true,
			bucket: targetBucket,
			path: data.path,
			publicUrl:
				params.isPublic === false
					? null
					: this.getPublicUrl(data.path, targetBucket),
		};
	}

	async removeObjects(params: {
		paths: string[];
		bucket?: string;
	}): Promise<RemoveObjectsResult> {
		if (!this.client) {
			return {
				ok: false,
				reason: "NOT_CONFIGURED",
				message: "Supabase Storage não configurado.",
			};
		}

		if (params.paths.length === 0) {
			return {
				ok: true,
				bucket: params.bucket?.trim() || this.bucket,
				removedCount: 0,
			};
		}

		const targetBucket = params.bucket?.trim() || this.bucket;
		const { data, error } = await this.client.storage
			.from(targetBucket)
			.remove(params.paths);

		if (error) {
			return {
				ok: false,
				reason: "STORAGE_ERROR",
				message: error.message,
			};
		}

		return {
			ok: true,
			bucket: targetBucket,
			removedCount: data?.length ?? 0,
		};
	}
}

export function createSupabaseStorage(
	config: SupabaseStorageConfig,
): SupabaseStorageService {
	return new SupabaseStorageService(config);
}
