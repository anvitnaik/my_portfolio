"use client";

import React from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export function ResumeUpload() {
  const [file, setFile] = React.useState<File | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [uploading, setUploading] = React.useState(false);
  const [downloadUrl, setDownloadUrl] = React.useState<string | null>(null);

  const onFile = React.useCallback((f?: File | null) => {
    setError(null);
    if (!f) {
      setFile(null);
      return;
    }

    if (!ACCEPTED_TYPES.includes(f.type)) {
      setError("Please upload a PDF or Word document.");
      setFile(null);
      return;
    }

    if (f.size > MAX_FILE_SIZE) {
      setError("File is too large (max 5MB). Please choose a smaller file.");
      setFile(null);
      return;
    }

    setFile(f);
  }, []);

  const handleDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    onFile(dropped ?? null);
  };

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    onFile(e.target.files?.[0] ?? null);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = () => {
        const data = String(reader.result ?? "");
        try {
          localStorage.setItem(
            "uploadedResume",
            JSON.stringify({ name: file.name, type: file.type, data })
          );
          setDownloadUrl(data);
        } catch (e) {
          setError("Unable to store file in localStorage.");
        }
        setUploading(false);
      };
      reader.onerror = () => {
        setError("Unable to read file.");
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (e) {
      setError("Upload failed.");
      setUploading(false);
    }
  };

  React.useEffect(() => {
    // On mount, load an existing uploaded resume (if previously stored)
    try {
      const raw = localStorage.getItem("uploadedResume");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.data) setDownloadUrl(parsed.data);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <BlurFade delay={0.04}>
      <section id="resume-upload" className="mx-auto w-full max-w-2xl">
        <Card className="p-4">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-lg font-bold">Upload Resume</h3>
                <p className="text-muted-foreground text-sm">
                  Upload your resume (PDF or Word). Files are kept in-browser
                  for this demo and not sent to a server.
                </p>
              </div>
              <div>
                <Badge variant="secondary">Resume Upload</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div
              className="mt-3 flex flex-col items-center justify-center gap-3 rounded-md border border-dashed border-border p-6 text-sm text-muted-foreground hover:bg-accent"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="resume-file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleChange}
                className="hidden"
              />
              <label htmlFor="resume-file" className="cursor-pointer">
                <Button variant="outline" size="default">Choose file</Button>
              </label>
              <div>{file ? file.name : "No file selected"}</div>
              {error && <div className="text-destructive text-xs">{error}</div>}
            </div>
          </CardContent>
          <CardFooter className="mt-3 justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="default"
                onClick={handleUpload}
                disabled={!file || uploading}
              >
                {uploading ? "Uploading…" : "Upload"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFile(null);
                  setError(null);
                }}
              >
                Clear
              </Button>
            </div>
            <div className="text-xs text-muted-foreground">
              {downloadUrl ? (
                <a
                  href={downloadUrl}
                  download
                  className="text-blue-500 hover:underline"
                >
                  Download uploaded resume
                </a>
              ) : (
                "No uploaded resume"
              )}
            </div>
          </CardFooter>
        </Card>
      </section>
    </BlurFade>
  );
}

export default ResumeUpload;
