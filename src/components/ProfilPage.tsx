import { useEffect, useState } from 'react';
import { ArrowLeft, Save, RotateCcw, UserCheck } from 'lucide-react';
import type { PageId } from '../types';

interface ProfilPageProps {
  onNavigate: (page: PageId) => void;
}

interface DeveloperProfile {
  namaPengembang: string;
  institusi: string;
  jabatan: string;
  mataPelajaran: string;
  tahun: string;
  email: string;
  catatan: string;
}

const DEFAULT_PROFILE: DeveloperProfile = {
  namaPengembang: 'Tim Pengembang Media Pembelajaran IPS',
  institusi: 'SMP Negeri / Program Studi Pendidikan IPS',
  jabatan: 'Guru IPS / Pengembang Media Edukasi STEM',
  mataPelajaran: 'Ilmu Pengetahuan Sosial (IPS) – Kelas IX SMP/MTs',
  tahun: '2026',
  email: 'pengembang.ips@sekolah.sch.id',
  catatan:
    'Media pembelajaran interaktif ini dikembangkan untuk mendukung literasi kebencanaan berbasis STEM (Science, Technology, Engineering, Mathematics) serta penguatan karakter peduli pembangunan berkelanjutan (SDGs 4, 9, 11, dan 13).',
};

const STORAGE_KEY = 'mitigasi_sdgs_dev_profile_v1';

export function ProfilPage({ onNavigate }: ProfilPageProps) {
  const [profile, setProfile] = useState<DeveloperProfile>(DEFAULT_PROFILE);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DeveloperProfile>;
        setProfile({ ...DEFAULT_PROFILE, ...parsed });
      }
    } catch {
      // ignore storage parse failure
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage write failure
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleReset = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedNotice(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1">
            Identitas Media Pembelajaran
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Profil Pengembang
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Beranda
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Preview Card */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
              <UserCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {profile.namaPengembang}
              </h2>
              <p className="text-xs text-slate-600">{profile.jabatan}</p>
            </div>
          </div>

          <dl className="space-y-2.5 pt-3 border-t border-slate-100 text-sm">
            <div>
              <dt className="text-xs text-slate-500">Institusi / Sekolah</dt>
              <dd className="font-medium text-slate-900">{profile.institusi}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Mata Pelajaran &amp; Jenjang</dt>
              <dd className="font-medium text-slate-900">{profile.mataPelajaran}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Tahun Pengembangan</dt>
              <dd className="font-medium text-slate-900 tabular-nums">{profile.tahun}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Kontak / Email</dt>
              <dd className="font-medium text-sky-800 break-all">{profile.email}</dd>
            </div>
          </dl>

          <p className="text-xs text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
            {profile.catatan}
          </p>
        </section>

        {/* Editable Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">
            Lengkapi atau Ubah Informasi Pengembang
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-nama" className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Pengembang
              </label>
              <input
                id="prof-nama"
                type="text"
                required
                value={profile.namaPengembang}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, namaPengembang: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-institusi" className="block text-xs font-semibold text-slate-700 mb-1">
                Institusi / Sekolah / Kampus
              </label>
              <input
                id="prof-institusi"
                type="text"
                required
                value={profile.institusi}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, institusi: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-jabatan" className="block text-xs font-semibold text-slate-700 mb-1">
                Peran / Program Studi
              </label>
              <input
                id="prof-jabatan"
                type="text"
                value={profile.jabatan}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, jabatan: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-tahun" className="block text-xs font-semibold text-slate-700 mb-1">
                Tahun Pengembangan
              </label>
              <input
                id="prof-tahun"
                type="text"
                value={profile.tahun}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, tahun: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-email" className="block text-xs font-semibold text-slate-700 mb-1">
              Email / Kontak Pendukung
            </label>
            <input
              id="prof-email"
              type="text"
              value={profile.email}
              onChange={(e) =>
                setProfile((p) => ({ ...p, email: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-catatan" className="block text-xs font-semibold text-slate-700 mb-1">
              Informasi Pendukung
            </label>
            <textarea
              id="prof-catatan"
              rows={3}
              value={profile.catatan}
              onChange={(e) =>
                setProfile((p) => ({ ...p, catatan: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold whitespace-nowrap"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                Simpan Profil
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Kembalikan Default
              </button>
            </div>

            {savedNotice && (
              <span role="status" className="text-xs font-semibold text-emerald-700">
                Profil tersimpan di browser!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
