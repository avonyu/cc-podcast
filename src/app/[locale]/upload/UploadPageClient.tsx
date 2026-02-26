"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload, X, Loader2, FileAudio, FileImage } from "lucide-react";
import { authClient } from "@/lib/auth-client";

interface UploadProgress {
  audio: number;
  cover: number;
}

export default function UploadPageClient() {
  const router = useRouter();
  const t = useTranslations("upload");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ id: string } | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress>({ audio: 0, cover: 0 });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  // 确保组件在客户端挂载后再检查用户状态
  useEffect(() => {
    setMounted(true);
  }, []);

  // 使用 authClient.getSession() 验证 session
  useEffect(() => {
    const checkSession = async () => {
      const { data: session } = await authClient.getSession();
      if (!session?.user) {
        router.push("/auth/login");
      } else {
        setCurrentUser({ id: session.user.id });
      }
    };
    if (mounted) {
      checkSession();
    }
  }, [mounted, router]);

  // 如果未挂载或未登录，显示加载状态
  if (!mounted || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const uploadFileWithProgress = async (
    file: File,
    fileType: "audio" | "image"
  ): Promise<string> => {
    // Prepare form data
    const formData = new FormData();
    formData.append("file", file);
    formData.append("fileType", fileType === "image" ? "image" : "audio");

    // Use fetch with ReadableStream for progress tracking
    const response = await fetch("/api/upload-token", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Upload failed");
    }

    const data = await response.json();
    return data.url;
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!audioFile) {
      alert(t("audioFileRequired"));
      return;
    }

    setLoading(true);
    setUploadProgress({ audio: 0, cover: 0 });
    try {
      // Step 1: Upload audio file with progress
      const audioUrl = await uploadFileWithProgress(audioFile, "audio");

      // Step 2: Upload cover image (if exists) with progress
      let coverImageUrl: string | undefined;
      if (coverImage) {
        coverImageUrl = await uploadFileWithProgress(coverImage, "image");
      }

      // Step 3: Call API to create podcast in database
      const response = await fetch("/api/podcasts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          audioUrl,
          coverImage: coverImageUrl,
          authorId: currentUser!.id,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || t("createError"));
      }

      alert(t("success"));
      router.push("/");
    } catch (error) {
      console.error("Upload failed:", error);
      alert(error instanceof Error ? error.message : t("error"));
    } finally {
      setLoading(false);
      setUploadProgress({ audio: 0, cover: 0 });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "audio" | "image") => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === "audio") {
        if (!file.type.startsWith("audio/")) {
          alert(t("audioFileType"));
          return;
        }
        if (file.size > 100 * 1024 * 1024) { // 100MB limit
          alert(t("audioFileSize"));
          return;
        }
        setAudioFile(file);
      } else {
        if (!file.type.startsWith("image/")) {
          alert(t("coverImageType"));
          return;
        }
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
          alert(t("coverImageSize"));
          return;
        }
        setCoverImage(file);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">{t("title")}</h1>
            <p className="mt-2 text-muted-foreground">
              {t("subtitle")}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">{t("podcastTitle")}</Label>
                <Input
                  id="title"
                  placeholder={t("podcastTitlePlaceholder")}
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">{t("description")}</Label>
                <Textarea
                  id="description"
                  placeholder={t("descriptionPlaceholder")}
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="audio">{t("audioFile")}</Label>
                <div className="mt-2">
                  {audioFile ? (
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-primary/10 p-2">
                            <FileAudio className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{audioFile.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {(audioFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setAudioFile(null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      {loading && uploadProgress.audio > 0 && (
                        <div className="mt-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-muted-foreground">{t("uploading")}</span>
                            <span>{uploadProgress.audio}%</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all duration-300"
                              style={{ width: `${uploadProgress.audio}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <label htmlFor="audio-upload" className="cursor-pointer">
                      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 transition-colors hover:border-primary">
                        <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
                        <p className="font-medium">{t("audioUploadText")}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {t("audioUploadFormat")}
                        </p>
                      </div>
                      <input
                        id="audio-upload"
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => handleFileChange(e, "audio")}
                      />
                    </label>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="cover">{t("coverImage")}</Label>
                <div className="mt-2">
                  {coverImage ? (
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 overflow-hidden rounded-lg">
                            <img
                              src={URL.createObjectURL(coverImage)}
                              alt="Cover preview"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium">{coverImage.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {(coverImage.size / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setCoverImage(null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      {loading && uploadProgress.cover > 0 && (
                        <div className="mt-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-muted-foreground">{t("uploading")}</span>
                            <span>{uploadProgress.cover}%</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all duration-300"
                              style={{ width: `${uploadProgress.cover}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <label htmlFor="cover-upload" className="cursor-pointer">
                      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 transition-colors hover:border-primary">
                        <FileImage className="mb-4 h-12 w-12 text-muted-foreground" />
                        <p className="font-medium">{t("coverUploadText")}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {t("coverUploadFormat")}
                        </p>
                      </div>
                      <input
                        id="cover-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileChange(e, "image")}
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="flex-1"
                disabled={loading}
              >
                {t("cancel")}
              </Button>
              <Button type="submit" disabled={loading} className="flex-1 gap-2">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t("uploading")}
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    {t("uploadButton")}
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
