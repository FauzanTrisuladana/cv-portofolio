# Antigravity Workspace Guidelines

## Post-Changes Workflows & Verifikasi Kode

- Setiap kali ada penambahan atau perubahan berkas/kode oleh AI:
  1. Jalankan `pnpm fix` (misal `pnpm --prefix Frontend fix` atau `pnpm --prefix core-system-fe fix`) untuk memformat kode secara otomatis dan menerapkan auto-fix linting ESLint & Prettier agar kode rapi.
  2. Jalankan `tsc` (misal `pnpm --prefix Frontend exec tsc --noEmit` atau `pnpm --prefix core-system-fe exec tsc --noEmit`) untuk memastikan tidak ada error tipe data TypeScript.
  3. **Pengecekan Akhir Kerapian Locales (`src/locales/`)**: Wajib memastikan seluruh entri kamus pada berkas di `src/locales/` tertata rapi di mana setiap pasangan _key_ dan nilainya (_value_) berada dalam satu baris (_single-line_) tanpa terpisah baris. Selalu sertakan anotasi `// prettier-ignore` pada objek kamus dan pastikan `src/locales/**` tercantum di `.prettierignore` agar format rapi ini tidak terpecah oleh formatter.
  4. Pastikan seluruh berkas yang dimodifikasi dalam kondisi bersih tanpa error sebelum mengakhiri respons kepada user.

## Comment Rules

- Komentar hanya menyertakan deskripsi ringkas dari bagian yang ada, misalnya kegunaan fungsi (function) atau bagian tata letak UI/HTML (seperti bagian kiri, header, dsb.). Hindari komentar redundan atau penjelasan yang tidak perlu.

## Standar Arsitektur & Penempatan Logika TanStack Start (Frontend)

Seluruh proyek frontend berbasis TanStack Start (seperti `core-system-fe`) wajib mengikuti pola arsitektur modular yang seragam, mengacu pada struktur `WP4/Frontend`.

### 1. Struktur Hierarki Direktori (`src/`)

```
src/
├── env.ts                        # Validasi variabel lingkungan tipe-aman (t3-env + zod)
├── router.tsx                    # Konfigurasi router TanStack Start + integrasi SSR TanStack Query
├── routeTree.gen.ts              # Berkas otomatis hasil generate rute oleh TanStack Router CLI (tsr)
├── styles.css                    # Tailwind CSS v4 & styling tema global
│
├── assets/                       # Aset statis lokal yang diimpor ke kode (hasil ekstraksi desain)
│   ├── icons/                    # Ikon SVG / vektor grafis khusus
│   └── illustrations/            # Ilustrasi SVG / PNG (misal: empty-state, hero visual)
│
├── integrations/                 # Konfigurasi integrasi library eksternal
│   └── tanstack-query/
│       ├── root-provider.tsx     # QueryClient instance & konfigurasi opsi default query
│       └── devtools.tsx          # Devtools TanStack Query
│
├── lib/                          # Utilitas fungsi murni non-UI & helper umum
│   └── utils.ts                  # cn (clsx + tailwind-merge) & fungsi murni pembantu
│
├── hooks/                        # Custom React Hooks reusable yang tidak terikat domain/halaman
│   └── use-mobile.ts             # misal: useIsMobile, useDebounce, useLocalStorage
│
├── locales/                      # Kamus lokalisasi & teks presentasi aplikasi (Bahasa Indonesia)
│   ├── id/                       # Kamus Bahasa Indonesia
│   │   ├── errors.ts             # Galat umum infrastruktur & fallback status HTTP
│   │   ├── auth.ts               # Teks formulir & kamus galat modul autentikasi
│   │   ├── [feature].ts          # Teks presentasi & kamus galat per modul fitur
│   │   └── index.ts              # Penggabungan kamus galat fitur & barrel export ID
│   ├── types.ts                  # Kontrak tipe TypeScript kamus bahasa
│   └── index.ts                  # Resolver kamus bahasa terpusat & ekspor publik
│
├── services/                     # Layer akses data, Server Functions, & komunikasi API
│   ├── api.ts                    # Instance Axios, interceptors request/response, cookie auth SSR
│   ├── errorService.ts           # Penanganan & pemformatan error API terpusat
│   └── [feature]Service.ts       # Service per fitur:
│                                 # - Definisi tipe data TypeScript (DTO, Request, Response)
│                                 # - Helper domain spesifik (formatting, sorting, normalisasi)
│                                 # - TanStack Start Server Functions (createServerFn)
│
├── routes/                       # Rute berbasis berkas (TanStack Router)
│   ├── __root.tsx                # Root layout dokumen HTML, meta, devtools, & global providers
│   ├── index.tsx                 # Rute awal / pengarah navigasi (redirection)
│   ├── login.tsx                 # Rute publik / autentikasi tanpa sidebar
│   ├── _dashboard.tsx            # Pathless layout route (Auth Guard, Header, Sidebar, Outlet)
│   └── _dashboard/               # Rute halaman di dalam layout dashboard
│       └── [feature].tsx         # Rute halaman fitur (validateSearch, useServerFn, useQuery)
│
└── components/                   # Layer tampilan UI
    ├── ui/                       # Primitif UI atomik shadcn (button, input, dialog, card, table, dll)
    ├── shared/                   # Komponen UI reusable lintas halaman (header, sidebar, stat-card, filter-chip, dll)
    └── pages/                    # Komponen tampilan spesifik untuk satu halaman/fitur
        └── [feature]/            # Direktori fitur (misal: donasi, inventaris, distribusi)
            ├── index.ts          # Barrel export untuk komponen halaman
            ├── [feature]-data.ts # Mock data, opsi konstan UI, tipe khusus tampilan
            ├── [feature]-card.tsx# Sub-komponen card/tabel halaman
            └── [feature]-dialog.tsx # Sub-komponen modal/dialog halaman
```

---

### 2. Panduan Penempatan Logika (Separation of Concerns)

#### A. Path Import Alias

- Selalu gunakan alias path `#/*` untuk merujuk ke direktori `src/` (misal `#/services/api`, `#/components/ui/button`, `#/lib/utils`).

#### B. Pemanggilan API & Server Functions (`src/services/`)

- **Dilarang memanggil `axios` secara langsung di dalam komponen UI atau rute.**
- Seluruh permintaan HTTP ke backend wajib dibungkus di dalam berkas service (`[feature]Service.ts`) menggunakan **`createServerFn`** dari `@tanstack/react-start`, mengikuti standar SSR pada `core-system-fe/src/services/api.ts` dan `core-system-fe/src/services/errorService.ts`.
- Gunakan `.validator(...)` untuk validasi parameter/payload masukan.
- Gunakan instance `api` dari `#/services/api` di dalam blok `.handler(...)`.
- Tangani seluruh galat API menggunakan `handleApiError(error)` atau `handleApiErrorWithMessage(error, customMessage)` dari `#/services/errorService` agar error terstandarisasi dan dapat langsung dikonsumsi oleh `Alert` / `Toast` di UI.
- Satukan tipe data DTO, request, dan response dari API di dalam berkas service yang bersangkutan (lihat juga **Bagian 3** untuk standar integrasi lengkap dengan backend `core-system`).
- **Kewajiban Menahan (_Withhold_) Field Audit Database (`created_at`, `updated_at`) di Server Function**:
  - Dilarang keras meneruskan (_forward_) field audit teknis database mentah seperti `created_at` dan `updated_at` ke browser pengguna jika field tersebut tidak secara eksplisit dirancang untuk ditampilkan di UI.
  - Tahan (_withhold_) field `created_at` dan `updated_at` di dalam Server Function (`createServerFn`) dengan menyaringnya (strip/omit via helper sanitasi) sebelum data dikembalikan ke client/browser.
  - Apabila terdapat tanggal domain operasional yang memang bersumber dari `created_at` (misalnya `joinedDate` tanggal bergabung staf/volunteer), transformasi dan ganti namanya menjadi field domain tersebut (misal `joinedDate`) **di dalam Server Function** sembari tetap membuang mentahan `created_at` dan `updated_at` sebelum dikembalikan ke browser.
  - Dilarang keras memetakan field `created_at` atau `updated_at` menjadi data operasional lain yang tidak relevan (misalnya memetakan `created_at` donatur menjadi tanggal donasi terakhir). Jika data operasional terkait belum disediakan oleh API backend, gunakan nilai fallback aman (misal `"-"`).

Contoh pola pada `src/services/[feature]Service.ts`:

```typescript
import { createServerFn } from '@tanstack/react-start'
import { api } from './api'
import { handleApiError } from './errorService'

export interface ItemRecord {
  id: string
  name: string
  status: string
}

export interface ItemListResponse {
  success: boolean
  data: ItemRecord[]
}

// Mengambil daftar item
export const getItems = createServerFn({ method: 'GET' })
  .validator((data: { page?: number; per_page?: number }) => data)
  .handler(async ({ data }) => {
    try {
      const response = await api.get<ItemListResponse>('/v1/items', {
        params: data,
      })
      return response.data
    } catch (error) {
      return handleApiError(error)
    }
  })

// Membuat item baru
export const createItem = createServerFn({ method: 'POST' })
  .validator((payload: { name: string; status: string }) => payload)
  .handler(async ({ data }) => {
    try {
      const response = await api.post('/v1/items', data)
      return response.data
    } catch (error) {
      return handleApiError(error)
    }
  })
```

#### C. Rute & Orkestrator Data (`src/routes/`)

- Berkas rute bertindak sebagai orkestrator yang menghubungkan URL, autentikasi, pengambilan data, dan perakitan komponen UI.
- **Kewajiban Pemusatan `useServerFn` di Berkas Rute (Larangan di Komponen)**:
  - Seluruh penggunaan hook **`useServerFn` WAJIB 100% berada di dalam berkas rute (`src/routes/`)** dan dilarang keras berada di dalam komponen UI (`src/components/`).
  - Berkas rute bertanggung jawab mendeklarasikan server functions (misal `getItemsFn = useServerFn(getItems)`, `createItemFn = useServerFn(createItem)`), memicu `useQuery`, menginisialisasi handler aksi/mutasi, mengelola umpan balik notifikasi toast, dan mengedaluwarsakan query cache dengan `queryClient.invalidateQueries`.
- **`beforeLoad`**: Gunakan untuk evaluasi status sesi/login pengguna sebelum rute dimuat. Lempar `redirect({ to: '/login' })` jika pengguna belum terotentikasi.
- **Kewajiban URL Search Params Tipe-Aman dengan Zod (`validateSearch`)**:
  - Seluruh parameter kontrol dan penyaringan data halaman seperti **`search`** (pencarian), rentang tanggal (**`from` / `start_date`** dan **`to` / `end_date`**), filter kategori/status (misal **`program`**, **`status`**), pengurutan (**`sort`**), serta paginasi (**`page`**, **`per_page`**) **WAJIB ditaruh di dalam URL (Search Query Params)** dan tidak disimpan dalam `useState` lokal.
  - Definisikan skema validasi Zod dengan nilai fallback aman menggunakan `.catch(...)`.
  - Pasang validasi pada opsi rute: `validateSearch: (search: Record<string, unknown>) => [feature]SearchSchema.parse(...)`.
  - Konsumsi data search params di dalam komponen rute menggunakan **`Route.useSearch()`**.
  - Seluruh interaksi pengguna yang mengubah filter, input pencarian, rentang tanggal, halaman paginasi, atau sorting wajib memperbarui URL menggunakan hook **`navigate({ to: '...', search: (prev) => ({ ...prev, ... }), replace: true })`**.
  - Hal ini menjamin:
    1. State halaman persisten saat browser direfresh (_reload-safe_).
    2. URL dapat dibagikan (_shareable & bookmarkable_).
    3. Tombol navigasi browser _Back_ & _Forward_ bekerja secara alami.
    4. Mengacu pada implementasi referensi `WP4/Frontend/src/routes/_dashboard/alert.tsx`.
- **Konsumsi Data (Wajib `useQuery` untuk Seluruh Rute GET & Larangan Fetch Mentah)**:
  - Ambil server function menggunakan hook `useServerFn(...)` di dalam rute.
  - **Seluruh pengambilan data GET wajib dieksekusi via `useQuery` dari `@tanstack/react-query`**. Dilarang keras melakukan fetch mentah manual di dalam `useEffect` atau `useState` yang menyebabkan data harus dipanggil ulang setiap refresh tanpa caching.
  - **Wajib Mengedaluwarsakan Seluruh Query Terkait saat Mutasi Data**: Setiap aksi perubahan data (mutasi POST/PUT/PATCH/DELETE) via `useMutation` atau handler asinkron **WAJIB mengedaluwarsakan (_invalidate_) seluruh query yang berkaitan** (query daftar, detail, kartu ringkasan/statistik, dan entitas terkait) dengan `queryClient.invalidateQueries({ queryKey: [...] })`.

Contoh pola pada `src/routes/_dashboard/[feature].tsx`:

```typescript
import * as React from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { getItems, createItem } from '#/services/itemService'
import { ItemTableCard, ItemAddDialog } from '#/components/pages/item'

// 1. Skema validasi query params URL tipe-aman Zod
const itemSearchSchema = z.object({
  page: z.coerce.number().int().positive().catch(1),
  per_page: z.coerce.number().int().positive().catch(10),
  search: z.string().optional().catch(''),
  program: z.enum(['all', 'food-rescue', 'csr']).catch('all'),
  from: z.string().optional().catch(''),
  to: z.string().optional().catch(''),
  sort: z.enum(['asc', 'desc']).catch('desc'),
})

export const Route = createFileRoute('/_dashboard/item')({
  validateSearch: (search: Record<string, unknown>) => {
    return itemSearchSchema.parse({
      ...search,
      page: search.page,
      per_page: search.per_page ?? search.perpage,
      search: typeof search.search === 'string' ? search.search : '',
      program: typeof search.program === 'string' ? search.program : 'all',
      from: typeof search.from === 'string' ? search.from : '',
      to: typeof search.to === 'string' ? search.to : '',
      sort: search.sort === 'asc' ? 'asc' : 'desc',
    })
  },
  component: ItemPage,
})

function ItemPage() {
  const navigate = useNavigate()
  // 2. Ambil state langsung dari URL
  const { page, per_page, search, program, from, to, sort } = Route.useSearch()
  const queryClient = useQueryClient()
  const getItemsFn = useServerFn(getItems)
  const createItemFn = useServerFn(createItem)

  const itemsQuery = useQuery({
    queryKey: ['items', { page, per_page, search, program, from, to, sort }],
    queryFn: () => getItemsFn({ data: { page, per_page, search, program, from, to, sort } }),
  })

  // 3. Perbarui URL saat filter berubah
  const handleFilterChange = (newProgram: string) => {
    navigate({
      to: '/_dashboard/item',
      search: (prev) => ({
        page: 1,
        per_page: prev.per_page ?? 10,
        search: prev.search ?? '',
        program: newProgram,
        from: prev.from ?? '',
        to: prev.to ?? '',
        sort: prev.sort ?? 'desc',
      }),
      replace: true,
    })
  }

  const handleCreate = async (payload: { name: string; status: string }) => {
    await createItemFn({ data: payload })
    queryClient.invalidateQueries({ queryKey: ['items'] })
  }

  return (
    <div className="p-6 space-y-6">
      <ItemTableCard data={itemsQuery.data?.data} isLoading={itemsQuery.isLoading} />
      <ItemAddDialog onSubmit={handleCreate} />
    </div>
  )
}
```

#### D. Komponen Tampilan UI (`src/components/`)

- **Larangan Keras `useServerFn` di Dalam Komponen UI**:
  - Dilarang keras memanggil hook **`useServerFn`** di dalam berkas komponen UI apa pun (`src/components/`, termasuk `components/ui/`, `components/shared/`, dan `components/pages/`).
  - Seluruh komponen UI harus murni berstatus presentasional (_dumb / controlled components_). Komponen hanya menerima data, opsi dropdown, status loading/error, dan fungsi _callback handler_ (misal: `onSubmit`, `onDelete`, `onRetry`, `initialData`, `options`) melalui **`props`** dari berkas rute (`src/routes/`).
  - Jika ada komponen form atau modal yang melakukan mutasi data atau membutuhkan data pendukung dari API (misal dropdown opsi divisi, kategori, mitra), seluruh pengambilan data dan mutasi API **harus tetap dipanggil dari berkas rute (`src/routes/`)** dan diteruskan ke form via props.
- **Prioritas Komponen Eksisting**: Saat slicing tampilan antarmuka, **wajib selalu mengutamakan penggunaan komponen yang sudah ada** di `src/components/ui/` dan `src/components/shared/` daripada menggunakan tag HTML mentah.
- **`components/ui/`**: Berisi komponen primitif atomik shadcn murni (Button, Dialog, Input, Table, Badge, Checkbox, dll). Bersih dari dependensi domain logic.
- **`components/shared/`**: Berisi komponen reusable lintas halaman (Header, Sidebar, StatCard, FilterChip, OptionCard, ProgressBar, FileUpload, EmptyState, GoogleSignInButton, dll).
- **`components/pages/[feature]/`**:
  - Berisi komponen tampilan yang hanya digunakan pada fitur/halaman tertentu (misal tabel data fitur, modal form spesifik fitur).
  - Menyediakan berkas `[feature]-data.ts` untuk menyimpan konstanta opsi dropdown/tab, tipe khusus presentasi UI, atau data mock sementara sebelum integrasi API (wajib dibersihkan pasca-integrasi).
  - Menyediakan berkas `index.ts` (barrel export) agar rute dapat mengimpor seluruh komponen fitur secara ringkas.

#### E. Custom Hooks (`src/hooks/`)

- Tempatkan fungsi React Hook yang reusable lintas domain dan halaman:
  - **`use-mobile.ts`**: Hook deteksi layar responsif mobile (`useIsMobile`).
  - **`use-user-profile.ts` (`useUserProfile`)**: Hook profil pengguna terpusat berbasis TanStack Query (`useQuery`). Menyediakan `initialData` sinkron dari `localStorage` / cookie untuk performa instan tanpa loading flicker, integrasi Server Function `getUserProfile`, serta getter praktis siap pakai di seluruh komponen/halaman (`user`, `name`, `email`, `role`, `roleLabel`, `isStaff`, `isSuperAdmin`, `isCore`, `isRegularStaff`, `isOperational`, `isHero`, `divisionId`, `divisionName`, `isAuthenticated`) sehingga halaman dan komponen UI tidak perlu melakukan pengecekan manual berulang.

#### F. Integrasi TanStack Query & Router Context

- Inisialisasi `QueryClient` diatur melalui `src/integrations/tanstack-query/root-provider.tsx`.
- Router TanStack Start dihubungkan dengan Query Client pada `src/router.tsx` menggunakan `setupRouterSsrQueryIntegration` agar state cache query tersinkronisasi antara SSR dan Client.
- Objek `queryClient` diteruskan ke konteks rute via `createRootRouteWithContext<{ queryClient: QueryClient }>()` pada `src/routes/__root.tsx`.

#### G. Pengelolaan Aset Statis & Ekstraksi Desain (Figma Asset Extraction)

- **Ekstraksi Aset Wajib**: Setiap kali ada kebutuhan ikon SVG, ilustrasi grafis, atau gambar PNG/JPG/WebP dari desain Figma (misalnya ilustrasi Empty State, custom icon, emblem, logo, dsb.), aset tersebut **wajib diekstrak langsung dari Figma** dan disimpan ke dalam folder aset lokal di dalam `src/assets/`:
  - `src/assets/icons/` untuk ikon SVG atau vektor grafis khusus.
  - `src/assets/illustrations/` untuk ilustrasi halaman/komponen (SVG / PNG).
  - Gunakan impor langsung via alias path `#/*` (misal `import logoPng from '#/assets/illustrations/bbj-logo.png'`). Hindari menaruh aset statis komponen ke dalam folder `public/`.
- **Larangan URL Sementara**: Dilarang keras menggunakan URL aset sementara bawaan Figma (`https://www.figma.com/api/mcp/asset/...`) di dalam kode runtime karena memiliki masa kedaluwarsa (expired). Seluruh aset visual wajib diunduh/diekstrak ke repositori lokal dan diimpor menggunakan path alias (misal `import cariKosongSvg from '#/assets/illustrations/cari-kosong.svg'`).

#### H. Implementasi Animasi & Motion Desain (Figma Motion & Animations)

- **Kewajiban Menerapkan Animasi**: Jika di dalam halaman, layar, atau komponen Figma yang diberikan terdapat animasi, motion, atau transisi interaktif (seperti transisi perpindahan halaman/rute, efek hover/active/focus, animasi popup dialog/modal, toast slide/fade-in, accordion, skeleton shimmer, dsb.):
  - AI **wajib mengimplementasikan animasinya di frontend** agar interaksi dan pengalaman visual di antarmuka web semirip mungkin dengan desain Figma.
  - Gunakan utilitas Tailwind CSS v4 (seperti `transition-*`, `duration-*`, `ease-*`, `@keyframes`, `animate-*`) atau library pendukung animasi yang telah terpasang.
  - Perhatikan nilai durasi, easing (timing function), dan stagger/delay agar gerakan halus, responsif, dan tidak memberatkan kinerja render browser.
  - Sediakan fallback `motion-reduce` untuk preferensi pengguna yang membatasi pergerakan (_reduced motion_).

#### I. Aturan Slicing Desain & Kewajiban Menggunakan Komponen Eksisting

- **Wajib Menggunakan Komponen Eksisting**: Saat melakukan slicing desain (baik dari Figma maupun spesifikasi desain lainnya), **wajib selalu mengutamakan dan menggunakan komponen yang sudah ada** di dalam `src/components/` terlebih dahulu:
  - Gunakan komponen primitif di `src/components/ui/` (seperti `Button`, `Input`, `Dialog`, `Table`, `Badge`, `Avatar`, `Checkbox`, `Alert`, `Switch`, `Tooltip`, dsb.).
  - Gunakan komponen bersama di `src/components/shared/` (seperti `GoogleSignInButton`, `StatCard`, `EmptyState`, `ProgressBar`, `FileUpload`, `FilterChip`, dsb.).
- **Dilarang Langsung Menggunakan Elemen HTML Mentah**: Dilarang keras langsung menggunakan elemen HTML mentah/native (seperti `<input>`, `<button>`, `<table>`, dsb.) jika komponen padanannya sudah tersedia di `src/components/ui/` atau `src/components/shared/`.
- **Penyesuaian & Komposisi Props**: Jika komponen eksisting membutuhkan penyesuaian gaya atau tata letak (misal lebar penuh dengan `w-full max-w-none`, penambahan trailing/leading icon, varian warna, atau ukuran), manfaatkan props yang tersedia (seperti `className`, `variant`, `size`, `shape`, `leadingIcon`, `trailingIcon`) tanpa merusak fungsionalitas dasar komponen.
- **Komponen Khusus Halaman**: Hanya buat sub-komponen baru jika memang benar-benar belum tersedia padanannya di desain sistem dan komponen tersebut murni spesifik untuk kebutuhan fitur tertentu (tempatkan di `src/components/pages/[feature]/`).

#### J. Pemisahan Data & Konfigurasi dari Logika Render (Data-Driven UI & Separation of Concerns)

- **Wajib Data-Driven (Dilarang Hardcoding Elemen Berulang)**: Dilarang keras menuliskan pemanggilan komponen atau elemen UI berulang secara manual satu per satu di dalam blok JSX/render (misalnya puluhan baris pemanggilan `<NavItem>`, `<Button>`, `<Card>`, tab navigasi, menu opsi, form fields, filter list, dashboard cards, dsb.).
- **Maksimalkan Pemisahan Data dari Bagian Render**:
  - Seluruh data statis, daftar item navigasi, opsi pilihan, daftar aksi cepat (_quick actions_), skema form, kolom tabel, atau kartu ringkasan wajib dipisahkan ke dalam struktur data/array konfigurasi tersendiri dengan tipe TypeScript yang terdefinisi jelas (`interface` / `type`).
  - Untuk data spesifik halaman/fitur, simpan konfigurasi di dalam berkas `[feature]-data.ts` atau di bagian atas berkas komponen sebelum deklarasi fungsi komponen.
  - Untuk komponen reusable/shared (seperti `Sidebar`, `Header`, `Nav`), sediakan konfigurasi default (misal: `defaultSidebarGroups`, `defaultNavItems`) dan teruskan melalui `props` opsional agar mudah diuji, diubah, maupun diperluas.
- **Render Dinamis Menggunakan Perulangan (`.map()`)**:
  - Bagian JSX/render hanya bertugas melakukan iterasi data (`.map()`) dan merender komponen representasi secara dinamis, sehingga kode render tetap ramping, bersih, dan mudah dirawat.
  - Setiap elemen hasil perulangan wajib memiliki atribut `key` unik (misal: `item.id` atau `item.to`).
  - Evaluasi logika kondisional (seperti filter hak akses `role`, status rute `isActive`, status `disabled`, badge, atau accordion submenu) langsung di dalam alur perulangan, bukan dengan menduplikasi blok kode JSX.

#### K. Kewajiban Tooltip pada Tombol Ikon Tanpa Teks (Icon-Only Buttons)

- **Wajib Menggunakan Tooltip**: Seluruh tombol interaktif yang hanya menampilkan ikon saja tanpa label teks visual (seperti tombol aksi tabel: Lihat Detail, Edit, Hapus; tombol paginasi panah sebelumnya/selanjutnya; tombol hamburger menu; tombol aksi cepat ikon; dsb.) **WAJIB dibungkus atau dilengkapi dengan komponen `Tooltip`** (`#/components/ui/tooltip` atau prop `tooltip` pada `IconButton`).
- **Deskripsi yang Jelas & Informatif**: Teks konten tooltip harus mendeskripsikan aksi tombol secara singkat, jelas, dan kontekstual (misal: `"Lihat detail donasi"`, `"Edit data donasi"`, `"Hapus donasi"`, `"Halaman Sebelumnya"`, `"Halaman Selanjutnya"`).
- **Aksesibilitas & User Experience**: Selain tooltip visual saat hover/fokus, pastikan atribut `aria-label` tetap terpasang pada tombol untuk mendukung pembaca layar (_screen reader_).

#### L. Standar Penggunaan Token Warna & Shadow (Larangan Kode Hex Mentah & Arbitrary CSS Variable)

- **Dilarang Menggunakan Warna Hex Mentah atau Arbitrary `var(...)`**: Dilarang keras menuliskan kelas Tailwind dengan nilai kode hex mentah (seperti `bg-[#007d85]`, `text-[#142023]`, `border-[#e2e7e8]`, `drop-shadow-[0px_2px_0px_#142023]`) maupun pemanggilan CSS variable secara langsung menggunakan arbitrary value (seperti `bg-[var(--color-bg-brand)]`, `text-[var(--color-text-primary)]`).
- **Wajib Menggunakan Token `@theme` dari `src/styles.css`**: Seluruh penulisan warna latar, teks, border, ring, maupun shadow wajib mengambil utility class yang sudah didefinisikan pada blok `@theme` di `src/styles.css` (misalnya `bg-brand`, `bg-brand-hover`, `text-brand`, `bg-surface`, `bg-neutral-100`, `text-neutral-900`, `text-neutral-600`, `border-neutral-200`, `border-border-input`, `bg-bondi-50`, `bg-sunny-300`, `shadow-pop-sm`, `shadow-focus-ring`, `shadow-focus-ring-danger`, dsb.).
- **Penambahan Token Baru**: Jika terdapat kebutuhan token warna atau shadow dari sistem desain yang belum terdaftar di blok `@theme`, daftarkan terlebih dahulu token tersebut di `src/styles.css` sebelum menggunakannya sebagai class Tailwind di komponen.

#### M. Kewajiban Notifikasi Toast pada Setiap Aksi Pengguna (_Toast Feedback on Every Action_)

- **Wajib Ada Toast untuk Setiap Aksi**: Di seluruh proyek ini, **setiap aksi pengguna WAJIB memunculkan notifikasi Toast** (`toast` dari `#/components/ui/toast`) sebagai umpan balik instan:
  - **Aksi Berhasil (_Success_)**: Tampilkan `toast.success(...)` saat proses berhasil (misal: login berhasil `"Berhasil masuk! Selamat datang, {nama}"`, logout `"Berhasil keluar dari sistem."`, simpan/edit/hapus data, klaim war, reservasi donasi, dsb.).
  - **Aksi Gagal / Galat (_Error_)**: Tampilkan `toast.error(...)` saat proses gagal (misal: login gagal salah password, akun nonaktif, gagal menyimpan data, sesi berakhir, dsb.). Pada halaman atau dialog yang menampilkan komponen in-page `<Alert>`, notifikasi `toast.error` **tetap wajib dimunculkan** mendampingi `<Alert>` agar umpan balik langsung terlihat jelas oleh pengguna.
  - **Peringatan & Validasi Formulir (_Warning_)**: Tampilkan `toast.warning(...)` ketika ada validasi masukan yang belum lengkap atau peringatan izin/status pengguna (misal: formulir belum lengkap, email belum diverifikasi).
  - **Informasi / Status Sistem (_Info_)**: Tampilkan `toast.info(...)` untuk status sistem kontekstual (misal: ketika pengguna yang sudah terotentikasi membuka halaman login lalu dialihkan ke dashboard: `"Anda sudah login. Selamat datang, {nama}"`).

---

### 3. Standar Integrasi API Backend (`core-system`) ke Frontend (`core-system-fe`)

Setiap proses integrasi endpoint API ke frontend (`core-system-fe`) wajib mematuhi sepuluh ketentuan berikut:

#### A. Lokasi & Sumber Kebenaran Project Backend (`core-system/`)

- Seluruh kode sumber backend berada pada direktori `core-system/`.
- Sebelum menulis atau mengubah service frontend, wajib memeriksa kontrak aktual pada kode sumber backend:
  - Definisi rute dan middleware per endpoint di `core-system/internal/routes/routes.go`.
  - Logika handler, validasi payload, dan parameter query di `core-system/internal/handler/`.
  - Struktur klaim JWT (`user_id`, `email`, `is_staff`, `role`, `division_id`, `is_hero`) serta middleware otorisasi di `core-system/internal/auth/` dan `core-system/internal/middleware/auth.go`.
  - Format amplop response standar (`status`, `code`, `message`, `ref_id`, `data`, `meta`, `errors`) di `core-system/internal/response/response.go`.

#### B. Acuan Dokumentasi Kontrak API Teks (`core-system/docs/API_Contracts/`) & Koleksi Bruno (`core-system/docs/bbjcollections/`)

- **Dokumentasi Teks (API Contracts)**: Dokumentasi kontrak API berbentuk teks (Markdown) tersedia di `core-system/docs/API_Contracts/` yang mencakup `README.md`, `Auth.md`, `GoogleOAuth.md`, `Heroes.md`, `Staff.md`, `Sponsors.md`, `FoodItems.md`, `BeneficiaryCategories.md`, `Reimbursements.md`, `Donations.md`, `Wars.md`, dan `AttendanceAndBans.md`.
- **Dokumentasi Koleksi Bruno**: Dokumentasi API Bruno (OpenCollection) tersedia di `core-system/docs/bbjcollections/` yang mencakup modul `Authentication`, `Beneficiary Categories`, `Donations`, `Food Items`, `Heroes`, `Invitations`, `Reimbursements`, `Sponsors`, `Staff`, `Wars`, serta konfigurasi `environments`.
- Wajib merujuk pada kedua dokumentasi tersebut (`core-system/docs/API_Contracts/` untuk spesifikasi kontrak lengkap secara naratif dan `core-system/docs/bbjcollections/` untuk koleksi request Bruno) guna memahami struktur endpoint, HTTP method, query parameters, payload request, header, dan contoh response, lalu memverifikasi kecocokannya dengan implementasi handler aktual di `core-system/`.

#### C. Standar Penerapan API dengan SSR (`core-system-fe/src/services/`)

- Seluruh integrasi API di frontend wajib mengikuti pola SSR yang sudah diterapkan pada `core-system-fe/src/services/api.ts` dan `core-system-fe/src/services/errorService.ts`.
- Setiap permintaan HTTP ke backend wajib dibungkus di dalam **`createServerFn`** (`@tanstack/react-start`) pada berkas `core-system-fe/src/services/[feature]Service.ts` dengan menggunakan instance `api` dari `#/services/api`.
- Instance `api` secara otomatis menangani perilaku SSR berikut (jangan diduplikasi secara manual):
  - Menentukan `baseURL` runtime dari `SERVER_URL` dengan akhiran `/api`.
  - Membaca cookie `token` dari konteks request SSR (`getRequest()`) untuk disisipkan sebagai header `Authorization: Bearer <token>`.
  - Menserialisasi query parameter array menjadi format `key[]` serta menyesuaikan header untuk `FormData`.
  - Membersihkan cookie `token` dan `user` saat backend mengembalikan status `401 Unauthorized`.
- **Dilarang** melakukan pemanggilan `axios` atau `fetch` langsung dari komponen UI atau kode sisi client tanpa melalui `createServerFn`.

#### D. Kepatuhan terhadap Middleware & Pembatasan Role (`Role-Based Access Control`)

- Wajib memperhatikan middleware autentikasi dan pembatasan role pada tiap endpoint di `core-system/internal/routes/routes.go` dan `core-system/internal/middleware/auth.go`:
  - **Public**: Dapat diakses tanpa token autentikasi (misal registrasi, login, refresh token, daftar/detail food items).
  - **`OptionalAuthenticate`**: Dapat diakses publik maupun pengguna terautentikasi dengan token valid (misal daftar/detail donations, sponsors, beneficiary categories).
  - **`Authenticate`**: Wajib login dengan token JWT yang valid.
  - **`RequireHero` (`heroOnly`)**: Wajib memiliki klaim `is_hero: true` (misal profil & reservasi Hero, klaim/pembatalan klaim donasi).
  - **`RequireStaff` (`staffOnly`)**: Wajib memiliki klaim `is_staff: true` (misal manajemen staff, reimbursement, kategori penerima manfaat, serta daftar/klaim/check-in slot war staff).
  - **`RequireOperationalStaff` (`operationalOnly`)**: Wajib `is_staff: true` dengan `role === "super"` atau `division_id` adalah divisi Operasional (misal mutasi sponsor, mutasi food item, pembuatan/publikasi/pengelolaan siklus donasi, konfigurasi slot war staff, serta pencatatan presensi Hero).
  - **`RequireCoreStaff` (`coreOnly`)**: Wajib `is_staff: true` dengan `role === "super"` atau `role === "core"` (misal pencatatan presensi slot war staff serta manajemen ban pengguna).
- Frontend wajib menyelaraskan pembatasan role dan divisi tersebut pada dua lapisan:
  - **Route Guard (`beforeLoad`)**: Memvalidasi hak akses sebelum halaman dimuat dan melakukan `redirect` ke rute yang sesuai apabila role/divisi pengguna tidak memenuhi syarat.
  - **Kontrol Elemen UI**: Menyembunyikan atau menonaktifkan menu navigasi maupun tombol aksi mutasi (Tambah, Edit, Hapus, Publish, Ban, dll.) jika pengguna aktif tidak memiliki izin atas endpoint terkait.

#### E. Standar Pesan Bahasa Indonesia, Pemetaan Template di Frontend, & Tone of Voice Project

- **Pemisahan Peran Pesan Backend vs Frontend**:
  - Backend (`core-system/`) tetap mempertahankan pesan teknis berbahasa Inggris dan kode error mesin (`code` seperti `UNAUTHORIZED`, `FORBIDDEN`, `RATE_LIMIT_EXCEEDED`, `CONFLICT`, dll.) agar kontrak teknis backend, rangkaian unit test Go (`*_test.go`), dan koleksi Bruno tetap stabil tanpa regresi.
  - Frontend (`core-system-fe`) bertindak sebagai pengendali utama tampilan (_presentation layer_) dan **tidak menampilkan pesan mentah dari backend secara langsung**, melainkan menggunakan **template / kamus pemetaan pesan di Frontend** yang sepenuhnya berbahasa Indonesia dengan _tone of voice_ Berbagi Bites Jogja (BBJ) (hangat, komunikatif, sopan, dan mudah dipahami).
- **Pesan Sukses (Success Messages)**:
  - Seluruh pesan sukses didefinisikan langsung di sisi Frontend pada saat aksi pengguna berhasil dijalankan (misal: pemanggilan `toast.success("Data donasi berhasil disimpan.")` atau `toast.success("Pendaftaran Hero berhasil dikirim.")`), karena lapisan UI yang paling memahami konteks aksi pengguna.
- **Pesan Error, Kamus Locales Modular (`src/locales/`), & Hierarki Pemetaan Terpusat (`errorService.ts`)**:
  - **Dilarang keras menampilkan pesan error mentah berbahasa Inggris** dari backend maupun library HTTP (seperti `"Missing auth header"`, `"Invalid or expired authentication token"`, `"Operational division or super admin access required"`, `"Network Error"`, atau kode teknis `"INTERNAL_ERROR"`) kepada pengguna.
  - **Pola Pemisahan Kamus Galat Berbasis Modul (_Domain-Modular Locales_)**:
    - **Galat Spesifik Fitur**: Tempatkan pesan galat spesifik domain di dalam berkas modul fiturnya masing-masing (misal: pesan galat login, token sesi, dan undangan staf ditaruh di `src/locales/id/auth.ts`; galat donasi di `src/locales/id/donation.ts`).
    - **Galat Umum & Infrastruktur**: Berkas `src/locales/id/errors.ts` khusus menampung fallback status HTTP (400, 401, 403, 404, 500, dll.), kode galat generik sistem (`RATE_LIMIT_EXCEEDED`, `VAL_001`, `INTERNAL_ERROR`), dan pesan default ramah BBJ.
    - **Penggabungan Terpusat (_Unified Assembly_)**: Berkas `src/locales/id/index.ts` secara otomatis menggabungkan (_merge_) seluruh kamus modul ke dalam objek terpadu `idErrors` (diekspor melalui `#/locales`), sehingga `errorService.ts` tetap memiliki satu referensi lengkap tanpa perlu mengubah kode service setiap penambahan fitur baru.
    - **Kerapian Format Kamus (_Single-Line Key-Value_)**: Seluruh entri pemetaan di dalam `src/locales/` **wajib ditulis dalam satu baris per item (_key_ dan nilainya tidak boleh terpisah baris)**. Selalu gunakan anotasi `// prettier-ignore` pada deklarasi objek kamus dan pastikan `src/locales/**` tercantum di `.prettierignore` agar formatting otomatis tidak memecah baris.
  - Penanganan error di `core-system-fe/src/services/errorService.ts` wajib membaca konteks pesan dari respons backend dan memetakannya menggunakan kamus dari `#/locales` secara berjenjang dengan urutan prioritas:
    1. **Pesan Kustom Eksplisit (`customMessage`)**: Digunakan saat pemanggilan service memakai `handleApiErrorWithMessage(error, "Pesan Bahasa Indonesia kontekstual")`.
    2. **Pemetaan Berdasarkan Pesan API Backend (`API_MESSAGE_MAP`)**: Membaca atribut `message` dari respons API dan memetakannya ke bahasa Indonesia yang kontekstual dan komunikatif (misal: `"Invalid email or password"` ➔ `"Email atau kata sandi salah. Silakan periksa kembali."`, `"Account has been deactivated. Please contact support."` ➔ `"Akun telah dinonaktifkan. Silakan hubungi Administrator BBJ."`, `"Invalid or expired authentication token"` ➔ `"Sesi kamu telah berakhir. Silakan masuk kembali."`). Hal ini krusial agar kasus spesifik tidak tertimpa oleh kode umum (misal kode umum `UNAUTHORIZED` yang bisa berarti salah kata sandi pada login maupun token kedaluwarsa pada middleware auth).
    3. **Pemetaan Berdasarkan Atribut `code` Backend (`ERROR_CODE_MAP`)**: Memetakan kode mesin dari backend (misal: `RATE_LIMIT_EXCEEDED` ➔ `"Terlalu banyak permintaan. Mohon tunggu beberapa saat."`, `EMAIL_NOT_VERIFIED` ➔ `"Email kamu belum diverifikasi. Silakan periksa kotak masuk email kamu."`, `VAL_001` ➔ `"Format data yang dikirimkan tidak valid. Silakan periksa kembali."`, `FORBIDDEN` ➔ `"Kamu tidak memiliki izin untuk melakukan tindakan ini."`).
    4. **Pesan Langsung Respons API (`rawMessage`)**: Jika respons API mengembalikan pesan yang sudah berbahasa Indonesia atau pesan kontekstual yang aman ditampilkan.
    5. **Pemetaan Berdasarkan HTTP Status Code (`HTTP_STATUS_FALLBACK`)**: Fallback untuk status standar seperti `400`, `401`, `403`, `404`, `409`, `429`, dan `500`.
    6. **Fallback Default Bahasa Indonesia**: Jika seluruh pemetaan di atas tidak menghasilkan pesan, gunakan kalimat ramah default: `"Terjadi kendala pada sistem. Silakan coba beberapa saat lagi."`

#### F. Penanganan Error API Terpusat dengan `errorService.ts` ke `Alert` dan Kewajiban Notifikasi `Toast`

- Seluruh blok `catch` di dalam Server Function (`[feature]Service.ts`) **wajib** menyalurkan error melalui `handleApiError(error)` atau `handleApiErrorWithMessage(error, customMessage)` dari `core-system-fe/src/services/errorService.ts` (`#/services/errorService`), sehingga menghasilkan `ApiError` terstandarisasi dengan properti `message`, `status`, dan `apiErrors`.
- Di lapisan rute atau komponen UI (`useQuery`, `useMutation`, atau handler aksi), konsumsi objek error tersebut menggunakan helper dari `#/services/errorService` (`isApiError`, `getErrorMessages`, `getFieldError`) untuk ditampilkan melalui komponen notifikasi standar project:
  - **Toast (`toast.error(...)`, `toast.success(...)`, `toast.warning(...)`, `toast.info(...)` dari `#/components/ui/toast`)**: **Wajib dimunculkan pada setiap aksi interaktif pengguna** sebagai notifikasi pop-up global (keberhasilan simpan/edit/hapus/login/logout, kegagalan request API, peringatan validasi form, atau notifikasi pengalihan sesi). Keberadaan komponen `<Alert>` tidak meniadakan kewajiban pemanggilan `toast`.
  - **Alert (`<Alert tone="danger" | "warning" | "info" | "success" />` dari `#/components/ui/alert`)**: Digunakan untuk menampilkan error atau peringatan kontekstual yang perlu tetap terlihat di halaman, kartu, atau bagian atas form/dialog (misal gagal memuat data utama, pembatasan akses role, atau ringkasan galat validasi).
  - **Validasi Per-Field (`getFieldError(err, fieldName)`)**: Apabila `err.apiErrors` berisi detail galat per kolom dari backend, teruskan ke prop `error` pada komponen `Input` / `FieldHelper` (`#/components/ui/field-helper`) di samping menampilkan `Alert` atau `toast.error`.

#### G. Pembersihan & Penghapusan Data Dummy Pasca-Integrasi API

- **Wajib Menghapus Mock/Dummy Data**: Setelah endpoint API backend selesai diintegrasikan ke frontend (melalui Server Function `createServerFn` dan `useQuery` / `useMutation`), **seluruh variabel atau data dummy/mock lokal (misal: array mock data di `[feature]-data.ts` atau fallback dummy di rute/komponen) WAJIB dihapus secara bersih**.
- **Ketergantungan Tunggal pada API**: Seluruh data yang dirender ke antarmuka (tabel, kartu stat, daftar item, modal) harus bersumber 100% dari respons API backend riil (`core-system`). Dilarang mencampur atau meninggalkan fallback dummy data (misal `data ?? mockData` atau `data?.length ? data : dummyList`) di dalam kode setelah integrasi selesai.
- **Pembersihan Berkas `[feature]-data.ts`**: Setelah data dinamis terhubung ke API, berkas `[feature]-data.ts` hanya boleh menyisakan konstanta konfigurasi UI murni (seperti daftar opsi filter dropdown statis, opsi tab, atau skema kolom tampilan) dan harus sepenuhnya steril dari baris data tiruan/dummy records.

#### H. Kewajiban TanStack Query untuk Seluruh Pengambilan Data GET (Larangan Fetch Mentah / Manual `useEffect`)

- **Wajib Menggunakan `useQuery`**: Seluruh rute, halaman, atau komponen yang mengambil data melalui endpoint GET (seperti daftar data/item, ringkasan statistik, detail entitas, riwayat, atau opsi dinamis) **WAJIB membungkus pemanggilan Server Function di dalam `useQuery` dari `@tanstack/react-query`**.
- **Dilarang Keras Fetch Mentah (_No Raw Fetch_)**: Dilarang keras memanggil fungsi API / Server Function secara mentah di dalam `useEffect`, `useState`, atau event handler untuk inisialisasi data halaman yang menyebabkan data harus di-fetch ulang dari nol tanpa mekanisme caching setiap kali komponen me-render atau halaman direfresh.
- **Penyelarasan `queryKey` dengan URL Search Params**:
  - `queryKey` wajib menyertakan identitas rute dan seluruh parameter penyaringan yang aktif dari URL (misal: `queryKey: ['donations', { page, per_page, search, program, status, from, to, sort }]`).
  - Saat parameter URL berubah melalui `navigate({ search: ... })`, TanStack Query secara otomatis mengidentifikasi perubahan key dan melakukan _query fetching_ yang efisien tanpa duplikasi request (_deduplication_).
- **Pemanfaatan Kemampuan Penuh TanStack Query**:
  - Gunakan `data`, `isLoading`, `isFetching`, `isError`, dan `error` untuk mengontrol status UI (tampilan skeleton, state kosong, atau pesan galat).
  - Tentukan `staleTime` yang sesuai jika data bersifat semi-statis untuk mencegah refetch yang terlalu sering.
- **Kewajiban Mengedaluwarsakan Seluruh Query Terkait Pasca-Perubahan Data (_Query Invalidation on Data Mutation_)**:
  - Setiap kali ada aksi mutasi atau perubahan data (seperti penambahan data POST, perbaruan/edit PUT/PATCH, penghapusan DELETE, verifikasi/persetujuan aksi, klaim kuota/slot war, ban/unban pengguna, pencatatan presensi, dsb.), **seluruh query yang berkaitan WAJIB dikedaluwarsakan (_invalidated_)** menggunakan `queryClient.invalidateQueries({ queryKey: [...] })`.
  - **Cakupan Seluruh Query yang Wajib Dikedaluwarsakan Meliputi**:
    1. **Query Daftar / Koleksi**: Mengedaluwarsakan root query key modul (misal `queryClient.invalidateQueries({ queryKey: ['donations'] })` atau `['beneficiaries']`) agar seluruh kombinasi halaman (paginasi), pencarian, dan filter status menampilkan data mutakhir.
    2. **Query Detail Entitas**: Query data spesifik yang baru saja dimodifikasi (misal `queryClient.invalidateQueries({ queryKey: ['donation-detail', id] })` atau `['hero-detail', id]`).
    3. **Query Ringkasan, Statistik, & Dashboard**: Query ringkasan angka rekapitulasi, dashboard overview, atau kartu statistik yang terpengaruh oleh mutasi data (misal: `queryKey: ['dashboard-stats']`, `queryKey: ['donation-summary']`).
    4. **Query Entitas Terkait / Dependensi**: Jika mutasi data berdampak pada entitas atau modul lain (misal mutasi donasi mempengaruhi kuota heroes atau status reimbursement), query entitas terkait tersebut wajib ikut dikedaluwarsakan.
  - Hal ini menjamin antarmuka web selalu menampilkan kondisi data paling mutakhir (_fresh state_) secara instan tanpa mengharuskan pengguna memuat ulang (_hard refresh_) browser.

#### I. Larangan Mengubah Desain Frontend demi Keterbatasan API & Kewajiban Pencatatan di `apiReqMissing.md`

- **Larangan Keras Mengubah Desain / Tampilan Frontend**: Dilarang keras memodifikasi, memangkas, menghilangkan, atau mengubah desain tampilan antarmuka, tata letak, elemen, atau komponen form/tabel/kartu di Frontend (`core-system-fe`) hanya demi menyesuaikan keterbatasan response atau payload endpoint API backend yang ada. Desain antarmuka dan kebutuhan pengguna di Frontend adalah prioritas utama yang harus dipertahankan.
- **Kewajiban Pencatatan di `apiReqMissing.md`**: Jika terdapat data, atribut, atau _field_ yang dibutuhkan oleh antarmuka Frontend tetapi belum atau tidak dapat dipenuhi oleh endpoint API backend:
  - AI **WAJIB langsung mencatat kekurangannya secara jelas dan rinci** ke dalam berkas `apiReqMissing.md` di root workspace (`/home/fratsia/Project/Coding/BBJ/BBJ Baru/apiReqMissing.md`).
  - Format pencatatan wajib mencantumkan:
    1. **Rute Frontend**: Path rute halaman (misal: `/admin/donation`, `/admin/hero/detail`).
    2. **Endpoint API Terkait**: Metode HTTP dan URL endpoint (misal: `GET /v1/donations`, `POST /v1/heroes`).
    3. **Field yang Kurang**: Nama atribut/field yang dibutuhkan, tipe data yang diharapkan, dan bagian komponen/tampilan UI yang menggunakannya.
    4. **Catatan / Alasan Kebutuhan**: Penjelasan mengapa field ini diperlukan di UI dan perbedaannya dengan data yang dikembalikan oleh backend saat ini.
- **Penanganan Sementara di Frontend**: Pada kode frontend, gunakan nilai fallback atau placeholder aman sementara (seperti `"-"`, `0`, string kosong, atau nilai opsional yang tidak merusak layout maupun memicu runtime error) sembari menunggu backend melengkapi endpoint terkait, tanpa pernah menghapus atau merombak elemen UI yang telah dirancang.

#### J. Larangan Penggunaan `useServerFn` di Seluruh Komponen UI & Kewajiban Terpusat di Berkas Rute (`src/routes/`)

- **Larangan Keras `useServerFn` di Komponen**:
  - Hook **`useServerFn` DILARANG KERAS digunakan atau dipanggil di dalam seluruh berkas komponen UI** (`src/components/`, baik `components/ui/`, `components/shared/`, maupun `components/pages/`).
  - Seluruh inisialisasi dan pemanggilan `useServerFn` **WAJIB 100% berada di dalam berkas rute (`src/routes/`)**.
- **Pemanggilan API pada Formulir (Forms) & Dialog**:
  - Jika terdapat formulir atau modal yang melakukan mutasi (tambah, edit, hapus) atau membutuhkan data pendukung dari API (seperti opsi dropdown divisi, kategori penerima manfaat, sponsor, mitra, dll.), **seluruh pemanggilan API harus tetap berasal dari berkas rute (`src/routes/`)**.
  - Berkas rute bertindak sebagai _orchestrator_: mengeksekusi `useServerFn`, mengorkestrasi `useQuery` / mutasi, menangani `try-catch`, memunculkan notifikasi `toast`, serta mengedaluwarsakan query cache (`invalidateQueries`).
  - Komponen formulir atau dialog hanya boleh berstatus presentasional murni (_controlled components_), yang menerima:
    - Nilai awal (`initialData` / `initialValues`).
    - Opsi data dari API (misal `divisionOptions`, `categoryOptions`).
    - Status eksekusi (`isSubmitting`, `isLoading`, `isError`).
    - Fungsi handler aksi (misal `onSubmit: (values) => Promise<void> | void`, `onCancel: () => void`, `onRetry?: () => void`).
- **Alasan & Manfaat Arsitektural**:
  1. **Separation of Concerns**: Memisahkan lapisan data/orkestrator (rute) dari lapisan representasi visual (komponen).
  2. **Konsistensi Siklus SSR & Hydration**: Mencegah kebocoran server context TanStack Start ke komponen client yang dapat memicu hydration mismatch.
  3. **Kemudahan Pengujian (Testability) & Reusability**: Komponen antarmuka dapat digunakan kembali (_reusable_) atau diuji secara terisolasi tanpa dependensi langsung ke TanStack Start server runtime.
  4. **Pemusatan Siklus Cache**: Memastikan pembaruan cache query (`queryClient.invalidateQueries`) dan alur redirect navigasi browser selalu tertata rapi di satu berkas rute.

#### K. Kewajiban Pencatatan Field API yang Tidak Digunakan di Frontend ke `feReqMissing.md`

- **Pencatatan Atribut API Berlebih / Tidak Digunakan**:
  - Jika terdapat atribut, data, atau _field_ yang disediakan oleh endpoint API backend (misal dari API Contract atau payload response server) namun **tidak dipakai, tidak dibutuhkan, atau tidak ditampilkan pada antarmuka Frontend (`core-system-fe`)**:
  - AI **WAJIB langsung mencatat atribut tersebut ke dalam berkas `feReqMissing.md`** di root workspace (`/home/fratsia/Project/Coding/BBJ/BBJ Baru/feReqMissing.md`).
- **Pengecualian Timestamp Audit (`created_at` / `updated_at`)**:
  - Khusus untuk field audit timestamp teknis database seperti **`created_at`** dan **`updated_at`** (serta variasi field created/update waktu teknis serupa), jika saat ini tidak digunakan atau tidak ditampilkan di antarmuka frontend, **TIDAK PERLU dicatat ke dalam `feReqMissing.md`**.
  - AI wajib secara otomatis mengabaikan (_ignore_) field `created_at` / `updated_at` tersebut saat membandingkan API contract dengan frontend.
- **Format Pencatatan di `feReqMissing.md`**:
  1. **Rute Frontend**: Path halaman terkait (misal: `/admin/partner`, `/admin/partner/detail`).
  2. **Endpoint API Backend**: Metode HTTP dan URL endpoint (misal: `GET /api/v1/sponsors`, `POST /api/v1/sponsors`).
  3. **Field API yang Tidak Digunakan**: Nama field dan tipe datanya di API contract.
  4. **Catatan / Alasan Tidak Digunakan**: Penjelasan ringkas mengapa field tersebut tidak diperlukan di tampilan frontend (misal: merupakan flag internal visibilitas publik `hidden`/`hide_donations` atau data teknis backend).
- **Larangan Memaksakan Tampilan**: Dilarang keras menambah elemen atau mengubah tampilan antarmuka di Frontend hanya agar seluruh field yang dikembalikan API backend terpakai. Frontend tetap mengacu murni pada desain UI/UX dan spesifikasi kebutuhan pengguna.

#### L. Standar Kesiapan Produksi Penuh & Larangan Mode Demo (Production-Ready Integration)

- **Kewajiban Standar Produksi (_Production-Ready / Production-Grade_)**:
  - Seluruh fitur, modul, formulir, tabel, kartu metrik, dan alur data yang diintegrasikan **WAJIB memenuhi standar produksi penuh**. Maksudnya, seluruh kode yang dihasilkan harus siap langsung digunakan di lingkungan produksi (_live production deployment_) tanpa bergantung pada skenario buatan, data palsu, atau perkakas pengujian sementara.
- **Larangan Keras Mode Demo, State Tiruan, & Query Parameter Demo**:
  - **Dilarang keras menyematkan mode "demo"**, preset simulasi demo, atau query parameter `?demo=...` pada rute, service, maupun komponen halaman yang telah diintegrasikan.
  - Alur sistem antarmuka harus 100% didorong oleh sesi pengguna yang sedang terotentikasi dan data riil dari backend.
- **Integritas Angka Metrik & Larangan _Offset_ Fiktif / Data Hantu**:
  - Dilarang keras memanipulasi angka metrik ringkasan, kartu statistik, atau badge tab filter dengan menambahkan nilai _offset_ historis palsu/fiktif (seperti menambahkan puluhan/ratusan klaim atau jutaan rupiah buatan) demi membuat tampilan terlihat "penuh" atau sekadar mencocokkan angka statis di Figma.
  - Jika database backend mengembalikan 0 data (kosong), kartu statistik wajib menampilkan angka riil (misal `Rp0` atau `0`) dan tabel/grid wajib merender komponen `EmptyState` resmi yang berpusat di tengah secara jujur, bersih, dan profesional.
- **Siklus Mutasi & Verifikasi Produksi**:
  - Setiap aksi pengguna (tambah, edit, hapus, unggah berkas, verifikasi status) harus terhubung langsung ke Server Function terkait dan memicu `queryClient.invalidateQueries` agar perubahan data di database langsung terefleksikan di UI secara reaktif.
  - Seluruh penanganan kesalahan (_error handling_), pembatasan akses hak otorisasi (_RBAC_), dan notifikasi `toast` wajib berfungsi optimal sesuai standar produksi.

---
