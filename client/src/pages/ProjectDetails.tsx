import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, PencilLine, RefreshCcw, Share2 } from "lucide-react";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import ExperiencePreview from "../components/project/ExperiencePreview";
import AudienceSelector from "../components/project/AudienceSelector";
import ToneSelector from "../components/project/ToneSelector";
import { getProject, regenerateExperience } from "../services/projectService";
import type { ExperienceSettings, Project } from "../types/project";

const defaultSettings: ExperienceSettings = {
  tone: "Professional",
  audience: "General",
  visualStyle: "modern",
};

function ProjectDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(
    location.state?.project ?? null,
  );
  const [loading, setLoading] = useState(!project);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [settings, setSettings] = useState<ExperienceSettings>({
    ...defaultSettings,
    tone: project?.tone ?? "Professional",
    audience: project?.audience ?? "General",
    visualStyle: project?.experience?.visualStyle ?? "modern",
  });

  useEffect(() => {
    const fetchProject = async () => {
      if (project || !id) {
        return;
      }

      try {
        setLoading(true);
        const fetched = await getProject(id);
        setProject(fetched ?? null);
        if (fetched?.experience) {
          setSettings({
            tone: fetched.tone,
            audience: fetched.audience,
            visualStyle: fetched.experience.visualStyle,
          });
        }
      } finally {
        setLoading(false);
      }
    };

    void fetchProject();
  }, [id, project]);

  if (loading) {
    return (
      <div className="min-h-[300px] rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
        Loading project details…
      </div>
    );
  }

  if (!project) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
        Project not found.
      </div>
    );
  }

  const experience = project.experience ?? {
    headline: "Your campaign is ready",
    subheadline:
      "We are preparing a custom interactive experience for this product.",
    benefits: ["Narrative clarity", "Audience alignment", "Conversion focus"],
    cta: "Explore Now",
    visualStyle: "modern",
    audience: project.audience,
    tone: project.tone,
  };

  const handleRegenerate = async () => {
    if (!id) return;

    const regenerated = await regenerateExperience(id, settings);
    setProject((current) =>
      current
        ? {
            ...current,
            audience: settings.audience,
            tone: settings.tone,
            experience: regenerated,
            updatedAt: new Date().toISOString(),
          }
        : current,
    );
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Project overview
            </div>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">
              {project.name}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="ghost"
              icon={<PencilLine size={16} />}
              onClick={() => navigate("/projects/new")}
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              icon={<RefreshCcw size={16} />}
              onClick={() => setIsModalOpen(true)}
            >
              Regenerate
            </Button>
            <Button variant="primary" icon={<Share2 size={16} />}>
              Share Preview
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <ExperiencePreview experience={experience} />

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h3 className="text-lg font-semibold text-slate-900">
              Experience details
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2">
                <span>Headline</span>
                <span className="font-medium text-slate-900">
                  {experience.headline}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2">
                <span>Audience</span>
                <span className="font-medium text-slate-900">
                  {experience.audience}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2">
                <span>Visual style</span>
                <span className="font-medium text-slate-900">
                  {experience.visualStyle}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2">
                <span>CTA</span>
                <span className="font-medium text-slate-900">
                  {experience.cta}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h3 className="text-lg font-semibold text-slate-900">Benefits</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {experience.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Regenerate experience"
      >
        <div className="space-y-5">
          <ToneSelector
            selected={settings.tone}
            onSelect={(value) =>
              setSettings((current) => ({ ...current, tone: value }))
            }
          />
          <AudienceSelector
            selected={settings.audience}
            onSelect={(value) =>
              setSettings((current) => ({ ...current, audience: value }))
            }
          />
          <div>
            <div className="mb-3 text-sm font-medium text-slate-700">
              Visual style
            </div>
            <div className="flex flex-wrap gap-2">
              {["modern", "premium", "immersive", "bold"].map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() =>
                    setSettings((current) => ({
                      ...current,
                      visualStyle: style,
                    }))
                  }
                  className={`rounded-full border px-3 py-2 text-sm font-medium capitalize transition ${
                    settings.visualStyle === style
                      ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full justify-center"
            onClick={handleRegenerate}
            icon={<ArrowRight size={16} />}
          >
            Generate new version
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default ProjectDetails;
