import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Download,
  Edit3,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  FILTER_TABS,
  type FilterCategory,
  type ProjectActionType,
  type ShowcaseProject,
} from '../data/projects';

interface AdminPageProps {
  projects: ShowcaseProject[];
  onSaveProjects: (next: ShowcaseProject[]) => void;
  onResetProjects: () => void;
  onBack: () => void;
}

const ADMIN_SESSION_KEY = 'portfolio_admin_authed_v1';
const ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || 'ranusha@2026';

const CATEGORY_OPTIONS: Exclude<FilterCategory, 'All'>[] = FILTER_TABS.filter(
  (tab): tab is Exclude<FilterCategory, 'All'> => tab !== 'All',
);

interface ProjectFormState {
  id: string;
  title: string;
  badge: string;
  filterCategory: Exclude<FilterCategory, 'All'>;
  description: string;
  techStackText: string;
  imagesText: string;
  actionType: ProjectActionType;
  externalUrl: string;
  fullDescription: string;
  keyFeaturesText: string;
  role: string;
  impact: string;
}

function emptyFormState(): ProjectFormState {
  return {
    id: '',
    title: '',
    badge: 'FULLSTACK',
    filterCategory: 'Desktop & Apps',
    description: '',
    techStackText: '',
    imagesText: '',
    actionType: 'external',
    externalUrl: '',
    fullDescription: '',
    keyFeaturesText: '',
    role: '',
    impact: '',
  };
}

function projectToFormState(project: ShowcaseProject): ProjectFormState {
  const imageList =
    project.images && project.images.length > 0
      ? project.images
      : project.imageUrl
        ? [project.imageUrl]
        : [];

  return {
    id: project.id,
    title: project.title,
    badge: project.badge,
    filterCategory: project.filterCategory,
    description: project.description,
    techStackText: project.techStack.join(', '),
    imagesText: imageList.join('\n'),
    actionType: project.actionType,
    externalUrl: project.externalUrl || project.modalProject?.linkUrl || '',
    fullDescription: project.modalProject?.details?.fullDescription || '',
    keyFeaturesText: (project.modalProject?.details?.keyFeatures || []).join('\n'),
    role: project.modalProject?.details?.role || '',
    impact: project.modalProject?.details?.impact || '',
  };
}

export default function AdminPage({
  projects,
  onSaveProjects,
  onResetProjects,
  onBack,
}: AdminPageProps) {
  const [isAuthed, setIsAuthed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState('');

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(emptyFormState);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setIsAuthed(true);
      setAuthError('');
      setPasscode('');
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsAuthed(false);
  };

  const openAddModal = () => {
    setEditingIndex(null);
    setForm(emptyFormState());
    setIsFormOpen(true);
  };

  const openEditModal = (project: ShowcaseProject, index: number) => {
    setEditingIndex(index);
    setForm(projectToFormState(project));
    setIsFormOpen(true);
  };

  const handleImageFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setForm((prev) => ({
            ...prev,
            imagesText: prev.imagesText
              ? `${prev.imagesText}\n${reader.result}`
              : reader.result,
          }));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleSaveForm = (e: FormEvent) => {
    e.preventDefault();

    const techStack = form.techStackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const images = form.imagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const generatedId =
      form.id ||
      `${form.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const existing = editingIndex !== null ? projects[editingIndex] : undefined;

    const newProject: ShowcaseProject = {
      id: generatedId,
      title: form.title.trim(),
      badge: form.badge.trim().toUpperCase() || 'PROJECT',
      filterCategory: form.filterCategory,
      description: form.description.trim(),
      techStack,
      imageUrl: images[0] || undefined,
      images: images.length > 0 ? images : undefined,
      visualType:
        existing?.visualType === 'social' && images.length === 0 ? 'social' : 'image',
      actionType: form.actionType,
      externalUrl: form.externalUrl.trim() || undefined,
      modalProject:
        form.actionType === 'modal'
          ? {
              id: generatedId,
              category: 'university',
              title: form.title.trim(),
              subtitle: form.badge.trim() || 'Project Details',
              description: form.description.trim(),
              tags: techStack,
              metaInfo: {
                team: form.badge.trim() || 'Featured Project',
                focus: form.filterCategory,
              },
              imageUrl: images[0] || undefined,
              linkText: 'View Project',
              linkUrl: form.externalUrl.trim() || undefined,
              details: {
                fullDescription: form.fullDescription.trim() || form.description.trim(),
                keyFeatures: form.keyFeaturesText
                  .split('\n')
                  .map((s) => s.trim())
                  .filter(Boolean),
                technologies: techStack,
                role: form.role.trim() || 'Creator & Developer',
                impact: form.impact.trim() || 'Deployed and showcased in portfolio.',
              },
            }
          : existing?.modalProject,
    };

    const updated = [...projects];
    if (editingIndex !== null) {
      updated[editingIndex] = newProject;
      flashStatus(`Updated "${newProject.title}"`);
    } else {
      updated.unshift(newProject);
      flashStatus(`Added "${newProject.title}"`);
    }

    onSaveProjects(updated);
    setIsFormOpen(false);
  };

  const handleDelete = (id: string, title: string) => {
    const updated = projects.filter((p) => p.id !== id);
    onSaveProjects(updated);
    setDeleteConfirmId(null);
    flashStatus(`Removed "${title}"`);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const updated = [...projects];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    onSaveProjects(updated);
    flashStatus(`Reordered "${moved.title}"`);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-projects.json';
    a.click();
    URL.revokeObjectURL(url);
    flashStatus('Exported projects JSON');
  };

  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-[#fbfbfd] flex items-center justify-center px-4 py-12 relative z-20">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200/90 shadow-xl p-7 sm:p-9 space-y-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-950 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>
            <span className="text-[11px] font-mono uppercase tracking-widest text-gray-400">
              ADMIN
            </span>
          </div>

          <div className="space-y-2">
            <div className="w-11 h-11 rounded-2xl bg-zinc-950 text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-extrabold text-gray-950 tracking-tight pt-1">
              Project Manager Login
            </h1>
            <p className="text-sm text-gray-500">
              Enter your admin passcode to add, edit, reorder, or remove portfolio projects.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-semibold text-gray-700 uppercase tracking-wider"
              >
                Passcode
              </label>
              <div className="relative">
                <input
                  id="admin-passcode"
                  type={showPasscode ? 'text' : 'password'}
                  required
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Enter admin passcode"
                  className="w-full px-4 py-3 pr-11 rounded-xl border border-gray-200 bg-gray-50/70 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((prev) => !prev)}
                  aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {authError && (
                <p className="text-xs text-rose-600 font-medium pt-1">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-sm transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              Sign In to Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbfbfd] relative z-20 pb-16">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-600 hover:text-gray-950 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Portfolio</span>
            </button>
            <span className="text-gray-300">/</span>
            <span className="text-sm font-bold text-gray-950">Projects Admin</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              title="Export projects JSON"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-gray-200 bg-white hover:border-gray-400 text-xs font-medium text-gray-700 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onResetProjects();
                flashStatus('Restored default projects');
              }}
              title="Reset to default projects"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-gray-200 bg-white hover:border-gray-400 text-xs font-medium text-gray-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="p-2 rounded-full border border-gray-200 bg-white hover:bg-gray-100 text-gray-600 hover:text-gray-950 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
              Manage Projects ({projects.length})
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Changes save automatically in your browser and update the Featured Projects section immediately.
            </p>
          </div>

          {statusMessage && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              <Check className="w-3.5 h-3.5" />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>

        {/* Projects List */}
        {projects.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center space-y-3">
            <p className="text-gray-600 font-medium">No projects in your portfolio yet.</p>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Your First Project</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  {/* Thumbnail */}
                  <div className="w-24 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shrink-0 flex items-center justify-center">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-[10px] font-mono text-gray-400 uppercase">
                        {project.visualType === 'social' ? 'SOCIAL' : 'NO IMG'}
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-gray-950 truncate">
                        {project.title}
                      </h2>
                      <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[10px] font-bold uppercase border border-gray-200">
                        {project.badge}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">
                        {project.filterCategory}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full bg-gray-50 border border-gray-200 text-[11px] text-gray-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <button
                    type="button"
                    onClick={() => handleMove(index, -1)}
                    disabled={index === 0}
                    title="Move up"
                    className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-gray-950 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(index, 1)}
                    disabled={index === projects.length - 1}
                    title="Move down"
                    className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-gray-950 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(project, index)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-200 bg-white hover:border-gray-400 text-xs font-semibold text-gray-800 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  {deleteConfirmId === project.id ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleDelete(project.id, project.title)}
                        className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-2.5 py-2 rounded-lg bg-gray-100 text-gray-700 text-xs font-medium cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(project.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-200 bg-rose-50/60 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Add / Edit Project Modal */}
      {isFormOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={() => setIsFormOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 shadow-2xl p-6 sm:p-8 relative space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-xl font-extrabold text-gray-950">
                {editingIndex !== null ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Smart Expense Tracker"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Badge Label *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="e.g. DESKTOP APP, AI | BOTS"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Filter Category
                  </label>
                  <select
                    value={form.filterCategory}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        filterCategory: e.target.value as Exclude<FilterCategory, 'All'>,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-zinc-950"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Click Action
                  </label>
                  <select
                    value={form.actionType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        actionType: e.target.value as ProjectActionType,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-zinc-950"
                  >
                    <option value="external">Open External Link</option>
                    <option value="modal">Open Details Modal</option>
                    <option value="lyrix">Open LYRIX Page</option>
                    <option value="social-proof">Open Social Proof Modal</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-700">
                  Short Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief summary displayed on the project card..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-700">
                  Tech Stack (comma separated)
                </label>
                <input
                  type="text"
                  value={form.techStackText}
                  onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
                  placeholder="React, TypeScript, Tailwind CSS"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950"
                />
              </div>

              {(form.actionType === 'external' || form.actionType === 'modal') && (
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Project / GitHub URL
                  </label>
                  <input
                    type="url"
                    value={form.externalUrl}
                    onChange={(e) => setForm({ ...form, externalUrl: e.target.value })}
                    placeholder="https://github.com/RanushYT/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-gray-700">
                    Image URLs (one per line for hover slideshow)
                  </label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-medium text-gray-700 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <textarea
                  rows={2}
                  value={form.imagesText}
                  onChange={(e) => setForm({ ...form, imagesText: e.target.value })}
                  placeholder="/assets/my-project/cover.png"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-zinc-950"
                />
              </div>

              {form.actionType === 'modal' && (
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Modal Details
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-gray-700">
                      Full Description
                    </label>
                    <textarea
                      rows={2}
                      value={form.fullDescription}
                      onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-gray-700">
                      Key Highlights (one per line)
                    </label>
                    <textarea
                      rows={2}
                      value={form.keyFeaturesText}
                      onChange={(e) => setForm({ ...form, keyFeaturesText: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-gray-700">
                        My Role
                      </label>
                      <input
                        type="text"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-gray-700">
                        Outcome &amp; Impact
                      </label>
                      <input
                        type="text"
                        value={form.impact}
                        onChange={(e) => setForm({ ...form, impact: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  {editingIndex !== null ? 'Save Changes' : 'Add Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
