import BlurFade from "@/components/magicui/blur-fade";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ResumeCard } from "@/components/resume-card";
import { portableTextToPlainText } from "@/lib/utils";
import { getWorkExperience, getEducation } from "@/lib/data";
import React from "react";

export default async function ResumeView() {
  const [work, education] = await Promise.all([
    getWorkExperience(),
    getEducation(),
  ]);

  return (
    <BlurFade delay={0.04}>
      <section id="resume-view" className="mx-auto w-full max-w-2xl">
        <Card className="p-4">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-lg font-bold">Resume</h3>
                <p className="text-muted-foreground text-sm">
                  View or download a PDF of my resume, or read the resume
                  details below.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/Anvit_resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="default">
                    View PDF
                  </Button>
                </a>
                <a href="/Anvit_resume.pdf" download>
                  <Button variant="ghost" size="sm">Download</Button>
                </a>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h4 className="font-semibold">Work Experience</h4>
                  <Badge variant="secondary">{work.length}</Badge>
                </div>
                <div className="grid gap-3">
                  {work.map((w) => (
                    <ResumeCard
                      key={w._id}
                      logoUrl={w.logo?.asset?.url ?? ""}
                      altText={w.company}
                      title={w.company}
                      subtitle={w.title}
                      href={w.url}
                      period={`${w.startDate ?? ""} - ${w.endDate ?? ""}`}
                      description={portableTextToPlainText(w.description ?? [])}
                      badges={[]}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h4 className="font-semibold">Education</h4>
                  <Badge variant="secondary">{education.length}</Badge>
                </div>
                <div className="grid gap-3">
                  {education.map((e) => (
                    <ResumeCard
                      key={e._id}
                      logoUrl={e.logo?.asset?.url ?? ""}
                      altText={e.school}
                      title={e.school}
                      subtitle={e.degree}
                      href={e.url}
                      period={`${e.startDate ?? ""} - ${e.endDate ?? ""}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </BlurFade>
  );
}
