import {
  Award,
  BookOpen,
  Clock3,
  CirclePlay,
  Crown,
  DoorOpen,
  KeyRound,
  Mail,
  Settings,
  Siren,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { auth, signIn, signOut } from "@/auth";
import TrashRainStage from "@/components/TrashRainStage";

const menuItems = [
  {
    label: "Chơi mới",
    href: "/play",
    icon: CirclePlay,
    tone: "primary",
  },
  {
    label: "Tiếp tục",
    detail: "Lần lưu cuối: Ngày 14",
    href: "/play",
    icon: DoorOpen,
  },
  {
    label: "Thông tin",
    detail: "Nhân vật, vật phẩm, ending",
    href: "/play",
    icon: BookOpen,
  },
  {
    label: "Cài đặt",
    detail: "Âm thanh, màn hình, tài khoản",
    href: "/play",
    icon: Settings,
  },
];

async function signInWithCredentials(formData: FormData) {
  "use server";

  await signIn("credentials", {
    username: formData.get("username"),
    password: formData.get("password"),
    redirectTo: "/",
  });
}

async function signOutFromHome() {
  "use server";

  await signOut({ redirectTo: "/" });
}

export default async function Home() {
  const session = await auth();
  const userRole = (session?.user as { role?: string } | undefined)?.role;
  const isAdmin = userRole === "admin";

  return (
    <main className="min-h-screen overflow-hidden bg-[#1a1918] text-[#e5e1d8]">
      <div className="pointer-events-none fixed inset-0 opacity-[0.08] [background-image:url('data:image/svg+xml,%3Csvg_viewBox=%220_0_120_120%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22n%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%220.9%22_numOctaves=%222%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22120%22_height=%22120%22_filter=%22url(%23n)%22_opacity=%220.65%22/%3E%3C/svg%3E')]" />

      <header className="relative z-20 border-b border-[#504a42] bg-[#181715]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Trang chủ 60secs">
            <span className="grid size-11 place-items-center rounded-sm border-2 border-[#0e0d0b] bg-[#b88921] text-[#17130a] shadow-[4px_4px_0_#0e0d0b]">
              <Siren size={24} />
            </span>
            <span className="text-xl font-bold text-[#f4efe4]">
              60secs
            </span>
          </Link>

          <nav className="flex items-center gap-1 text-sm text-[#d3c8b6]">
            <NavPopover
              label="Giới thiệu"
              icon={BookOpen}
              title="Hầm trú ẩn chưa bao giờ đủ chỗ."
              text="Thu thập đồ trong 60 giây, kéo gia đình xuống hầm và sống sót qua từng ngày bằng các lựa chọn khắc nghiệt."
            />
            <NavPopover
              label="Thành tựu"
              icon={Award}
              title="Huy chương rỉ sét"
              text="Mở khóa mốc ngày sống sót, chuỗi radio, ending hiếm và những lần thoát chết sát nút."
            />
            <a
              href="mailto:dev@60secs.local"
              className="hidden items-center gap-2 rounded-sm px-3 py-2 font-medium hover:bg-[#2a2824] md:inline-flex"
            >
              <Mail size={16} />
              Liên hệ
            </a>
            {isAdmin ? (
              <Link
                className="hidden items-center gap-2 rounded-sm px-3 py-2 font-medium hover:bg-[#2a2824] sm:inline-flex"
                href="/admin"
              >
                <Crown size={16} />
                Admin
              </Link>
            ) : null}
            <AuthMenu sessionName={session?.user?.name} isAdmin={isAdmin} />
          </nav>
        </div>
      </header>

      <section className="relative z-10 flex min-h-[calc(100vh-118px)] items-center">
        <div className="grid w-full grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[30%_1fr] lg:pl-[47px] lg:pr-12">
          <aside className="relative w-full max-w-[470px] justify-self-start rounded-sm border-2 border-[#5b5446] bg-[#2b261f] p-4 shadow-[12px_12px_0_#0d0c0b]">
            <div className="absolute left-1/2 top-0 z-30 h-10 w-40 -translate-x-1/2 -translate-y-1/2 rounded-sm border-2 border-[#5b5446] bg-[#171513] shadow-[0_8px_0_#0d0c0b]" />
            <div className="absolute left-3 right-3 top-3 h-3 rounded-sm bg-[#191612] shadow-[inset_0_2px_0_rgba(255,255,255,0.04)]" />
            <div className="rounded-sm border-2 border-[#6a6252] bg-[#211d18] p-4 shadow-[inset_0_0_28px_rgba(0,0,0,0.45)]">
              <div className="relative h-60 overflow-hidden rounded-sm border-2 border-[#17130f] bg-[#181612] shadow-[inset_0_0_26px_rgba(0,0,0,0.65),6px_6px_0_#15120f]">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(0deg,rgba(0,0,0,0.25)_1px,transparent_1px)] bg-[size:34px_34px] opacity-70" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_58%,rgba(184,137,33,0.18),transparent_38%),radial-gradient(circle_at_22%_24%,rgba(127,29,29,0.18),transparent_34%)]" />
                <div className="absolute left-4 top-4 z-20 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#b88921]">
                  <Clock3 size={15} />
                  Còn
                </div>
                <div className="absolute left-4 top-10 z-20 font-mono text-5xl font-black leading-none tracking-[0.08em] text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]">
                  00:60
                </div>
                <div className="absolute left-5 top-28 z-20 rotate-[-4deg] border-2 border-[#b88921]/60 px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.18em] text-[#b88921]/80">
                  Lockdown
                </div>
                <div className="absolute bottom-3 left-4 z-20 h-2 w-24 -rotate-[2deg] rounded-sm bg-[#0f0d0b] shadow-[0_10px_12px_rgba(0,0,0,0.85)]" />
                <Image
                  src="/assets/characters/dad_scare.png"
                  alt="Dad panic"
                  width={500}
                  height={500}
                  className="absolute -bottom-16 right-[-34px] z-30 h-64 w-64 object-contain drop-shadow-[0_22px_18px_rgba(0,0,0,0.9)]"
                />
                <div className="absolute bottom-0 left-0 right-0 z-40 h-10 bg-[linear-gradient(180deg,transparent,rgba(15,13,11,0.95))]" />
              </div>
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 border-t-2 border-dashed border-[#7a705d]" />
                <div className="h-3 w-16 rounded-sm border border-[#6a6252] bg-[#171513] shadow-[inset_0_2px_0_rgba(255,255,255,0.05)]" />
                <div className="h-px flex-1 border-t-2 border-dashed border-[#7a705d]" />
              </div>
              <div className="relative rounded-sm border-2 border-[#17130f] bg-[#171513] p-3 shadow-[inset_0_0_22px_rgba(0,0,0,0.7)]">
                <div className="pointer-events-none absolute inset-3 border border-dashed border-[#5f5648]/60" />
                <div className="relative grid grid-cols-2 gap-3">
                  {menuItems.map((item) => (
                    <MenuButton key={item.label} {...item} />
                  ))}
                </div>
              </div>
              <p className="hidden">
                <Clock3 size={16} />
                Còn 00:60
              </p>
              <h1 className="hidden">
                60 giây trước khi cửa đóng lại
              </h1>
            </div>
          </aside>

          <TrashRainStage />
        </div>
      </section>
    </main>
  );
}

function MenuButton({
  label,
  href,
  icon: Icon,
  tone,
}: {
  label: string;
  detail?: string;
  href: string;
  icon: typeof CirclePlay;
  tone?: string;
}) {
  const isPrimary = tone === "primary";

  return (
    <Link
      href={href}
      className={[
        "group flex min-h-16 items-center justify-between gap-3 rounded-sm border-2 px-3 py-3 transition",
        "hover:-translate-y-0.5 hover:translate-x-1 hover:shadow-[5px_5px_0_#0e0d0b]",
        isPrimary
          ? "border-[#0f0d08] bg-[#b88921] text-[#17130a]"
          : "border-[#5d5548] bg-[#1b1a18] text-[#e5e1d8] hover:border-[#b88921]",
      ].join(" ")}
    >
      <span className="min-w-0 text-lg font-semibold leading-tight">
        {label}
      </span>
      <Icon className="shrink-0 group-hover:rotate-6" size={23} />
    </Link>
  );
}

function NavPopover({
  label,
  icon: Icon,
  title,
  text,
}: {
  label: string;
  icon: typeof BookOpen;
  title: string;
  text: string;
}) {
  return (
    <details className="group relative hidden sm:block">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-sm px-3 py-2 font-medium hover:bg-[#2a2824]">
        <Icon size={16} />
        {label}
      </summary>
      <div className="absolute right-0 z-30 mt-2 w-72 rounded-sm border-2 border-[#51493d] bg-[#201d19] p-4 shadow-[8px_8px_0_#0d0c0b]">
        <h2 className="text-lg font-semibold text-[#b88921]">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#c0b5a2]">{text}</p>
      </div>
    </details>
  );
}

function AuthMenu({
  sessionName,
  isAdmin,
}: {
  sessionName?: string | null;
  isAdmin: boolean;
}) {
  if (sessionName) {
    return (
      <details className="group relative">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-sm px-3 py-2 font-medium hover:bg-[#2a2824]">
          {isAdmin ? <Crown size={16} /> : <KeyRound size={16} />}
          <span className="hidden sm:inline">{sessionName}</span>
        </summary>
        <div className="absolute right-0 z-30 mt-2 w-60 rounded-sm border-2 border-[#51493d] bg-[#201d19] p-4 shadow-[8px_8px_0_#0d0c0b]">
          <p className="mb-3 text-sm text-[#c0b5a2]">
            {isAdmin ? "Đang dùng quyền admin." : "Đang đăng nhập."}
          </p>
          <form action={signOutFromHome}>
            <button className="h-10 w-full rounded-sm border-2 border-[#5d5548] font-medium text-[#e5e1d8] hover:border-[#b88921]">
              Đăng xuất
            </button>
          </form>
        </div>
      </details>
    );
  }

  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-sm px-3 py-2 font-medium hover:bg-[#2a2824]">
        <KeyRound size={16} />
        Đăng nhập
      </summary>
      <form
        action={signInWithCredentials}
        className="absolute right-0 z-30 mt-2 grid w-64 gap-3 rounded-sm border-2 border-[#51493d] bg-[#201d19] p-4 shadow-[8px_8px_0_#0d0c0b]"
      >
        <input
          name="username"
          placeholder="Tên đăng nhập"
          className="h-10 rounded-sm border-2 border-[#51493d] bg-[#11100f] px-3 text-sm text-[#f4efe4] outline-none focus:border-[#b88921]"
        />
        <input
          name="password"
          type="password"
          placeholder="Mật khẩu"
          className="h-10 rounded-sm border-2 border-[#51493d] bg-[#11100f] px-3 text-sm text-[#f4efe4] outline-none focus:border-[#b88921]"
        />
        <button className="h-10 rounded-sm border-2 border-[#0f0d08] bg-[#b88921] font-semibold text-[#17130a]">
          Đăng nhập
        </button>
        <p className="text-xs text-[#9c927f]">Demo admin: admin / admin</p>
      </form>
    </details>
  );
}
