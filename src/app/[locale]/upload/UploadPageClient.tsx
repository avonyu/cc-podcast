"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload, X, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { uploadAudio, uploadCoverImage } from "@/lib/blob";

export default function UploadPageClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ id: string } | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!audioFile) {
      alert("Please select an audio file");
      return;
    }

    setLoading(true);
    try {
      // Step 1: Upload audio file to Vercel Blob
      const audioUrl = await uploadAudio(audioFile);

      // Step 2: Upload cover image (if exists) to Vercel Blob
      let coverImageUrl: string | undefined;
      if (coverImage) {
        coverImageUrl = await uploadCoverImage(coverImage);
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
        throw new Error("Failed to create podcast");
      }

      alert("Podcast uploaded successfully!");
      router.push("/");
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "audio" | "image") => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === "audio") {
        if (!file.type.startsWith("audio/")) {
          alert("Please select an audio file");
          return;
        }
        if (file.size > 100 * 1024 * 1024) { // 100MB limit
          alert("Audio file size must be less than 100MB");
          return;
        }
        setAudioFile(file);
      } else {
        if (!file.type.startsWith("image/")) {
          alert("Please select an image file");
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
            <h1 className="text-3xl font-bold text-foreground">Upload Podcast</h1>
            <p className="mt-2 text-muted-foreground">
              Share your audio content with the world. Fill in the details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Podcast Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter a descriptive title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your podcast (optional)"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="audio">Audio File *</Label>
                <div className="mt-2">
                  {audioFile ? (
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-2">
                          <Upload className="h-5 w-5 text-primary" />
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
                  ) : (
                    <label htmlFor="audio-upload" className="cursor-pointer">
                      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 transition-colors hover:border-primary">
                        <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
                        <p className="font-medium">Click to upload audio file</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          MP3, WAV, AAC up to 100MB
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
                <Label htmlFor="cover">Cover Image (Optional)</Label>
                <div className="mt-2">
                  {coverImage ? (
                    <div className="flex items-center justify-between rounded-lg border p-4">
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
                  ) : (
                    <label htmlFor="cover-upload" className="cursor-pointer">
                      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 transition-colors hover:border-primary">
                        <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
                        <p className="font-medium">Add a cover image</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          JPG, PNG up to 5MB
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
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading} className="flex-1 gap-2">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    Upload Podcast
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
