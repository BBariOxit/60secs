import {
  Award,
  BookOpen,
  Clock3,
  Crown,
  DoorOpen,
  KeyRound,
  Mail,
  Radio,
  Settings,
  Siren,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { auth, signIn, signOut } from "@/auth";

const menuItems = [
  {
    label: "Chơi mới",
    href: "/play",
    icon: Sparkles,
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
            <span className="grid size-11 place-items-center rounded-sm border-2 border-[#0e0d0b] bg-[#ffd700] text-[#17130a] shadow-[4px_4px_0_#0e0d0b]">
              <Siren size={24} />
            </span>
            <span className="text-xl font-extrabold text-[#f4efe4]">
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
              className="hidden items-center gap-2 rounded-sm px-3 py-2 font-bold hover:bg-[#2a2824] md:inline-flex"
            >
              <Mail size={16} />
              Liên hệ
            </a>
            {isAdmin ? (
              <Link
                className="hidden items-center gap-2 rounded-sm px-3 py-2 font-bold hover:bg-[#2a2824] sm:inline-flex"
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
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[380px_1fr] lg:px-8">
          <aside className="relative rounded-sm border-2 border-[#4f493e] bg-[#2b261f] p-5 shadow-[10px_10px_0_#0d0c0b]">
            <div className="absolute left-1/2 top-0 h-8 w-32 -translate-x-1/2 -translate-y-1/2 rounded-sm border-2 border-[#524a3c] bg-[#171513]" />
            <div className="mb-6 border-b-2 border-dashed border-[#686052] pb-4">
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase text-[#ffd700]">
                <Clock3 size={16} />
                Còn 00:60
              </p>
              <h1 className="text-4xl font-extrabold leading-[1.12] text-[#f4efe4] sm:text-5xl">
                60 giây trước khi cửa đóng lại
              </h1>
            </div>

            <div className="grid gap-3">
              {menuItems.map((item) => (
                <MenuButton key={item.label} {...item} />
              ))}
            </div>
          </aside>

          <BunkerScene />
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#504a42] bg-[#11100f]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-[#9c927f] sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>60secs Survival - giao diện chính, menu game và scene hầm trú ẩn.</p>
          <p>Next.js, TailwindCSS, Phaser, Zustand, Prisma.</p>
        </div>
      </footer>
    </main>
  );
}

function MenuButton({
  label,
  detail,
  href,
  icon: Icon,
  tone,
}: {
  label: string;
  detail?: string;
  href: string;
  icon: typeof Sparkles;
  tone?: string;
}) {
  const isPrimary = tone === "primary";

  return (
    <Link
      href={href}
      className={[
        "group flex min-h-16 items-center justify-between rounded-sm border-2 px-4 py-3 transition",
        "hover:-translate-y-0.5 hover:translate-x-1 hover:shadow-[5px_5px_0_#0e0d0b]",
        isPrimary
          ? "border-[#0f0d08] bg-[#ffd700] text-[#17130a]"
          : "border-[#5d5548] bg-[#1b1a18] text-[#e5e1d8] hover:border-[#ffd700]",
      ].join(" ")}
    >
      <span>
        <span className="block text-xl font-extrabold">{label}</span>
        {detail ? (
          <span className="mt-1 block text-sm text-[#a99f8d] group-hover:text-[#d5c8aa]">
            {detail}
          </span>
        ) : null}
      </span>
      <Icon className="shrink-0 group-hover:rotate-6" size={25} />
    </Link>
  );
}

function BunkerScene() {
  return (
    <div className="relative min-h-[520px] overflow-hidden rounded-sm border-2 border-[#4f493e] bg-[#232721] shadow-[10px_10px_0_#0d0c0b]">
      <div className="absolute inset-x-0 top-0 h-12 border-b-2 border-[#4f493e] bg-[#191b18]" />
      <div className="absolute left-8 top-5 flex items-center gap-2 text-xs font-bold uppercase text-[#ffd700]">
        <Radio size={16} />
        Tín hiệu yếu
      </div>
      <div className="absolute right-8 top-4 rounded-sm border border-[#ffd700] px-3 py-1 text-sm font-bold text-[#ffd700]">
        BUNKER-07
      </div>

      <Image
        src="/images/vault%20door.png"
        alt="Cửa hầm trú ẩn"
        width={500}
        height={500}
        priority
        className="absolute bottom-8 right-[2%] h-[380px] w-[380px] object-contain drop-shadow-[10px_10px_0_#111] sm:right-[5%] sm:h-[440px] sm:w-[440px]"
      />
      <Image
        src="/images/can%20soup.png"
        alt="Hộp súp"
        width={500}
        height={500}
        className="absolute bottom-7 left-8 h-36 w-36 rotate-[-9deg] object-contain drop-shadow-[5px_5px_0_#111]"
      />
      <Image
        src="/images/casset.png"
        alt="Băng cassette"
        width={500}
        height={500}
        className="absolute bottom-7 left-36 h-36 w-36 rotate-[8deg] object-contain drop-shadow-[5px_5px_0_#111]"
      />
      <Image
        src="/images/mapX.png"
        alt="Bản đồ"
        width={500}
        height={500}
        className="absolute bottom-36 left-16 h-32 w-32 rotate-[-4deg] object-contain drop-shadow-[4px_4px_0_#111]"
      />

      <div className="absolute bottom-16 right-10 rounded-sm border-2 border-[#111] bg-[#ffd700] px-4 py-2 text-sm font-extrabold text-[#17130a] shadow-[5px_5px_0_#111]">
        00:60
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#161412]" />
    </div>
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
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-sm px-3 py-2 font-bold hover:bg-[#2a2824]">
        <Icon size={16} />
        {label}
      </summary>
      <div className="absolute right-0 z-30 mt-2 w-72 rounded-sm border-2 border-[#51493d] bg-[#201d19] p-4 shadow-[8px_8px_0_#0d0c0b]">
        <h2 className="text-lg font-extrabold text-[#ffd700]">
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
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-sm px-3 py-2 font-bold hover:bg-[#2a2824]">
          {isAdmin ? <Crown size={16} /> : <KeyRound size={16} />}
          <span className="hidden sm:inline">{sessionName}</span>
        </summary>
        <div className="absolute right-0 z-30 mt-2 w-60 rounded-sm border-2 border-[#51493d] bg-[#201d19] p-4 shadow-[8px_8px_0_#0d0c0b]">
          <p className="mb-3 text-sm text-[#c0b5a2]">
            {isAdmin ? "Đang dùng quyền admin." : "Đang đăng nhập."}
          </p>
          <form action={signOutFromHome}>
            <button className="h-10 w-full rounded-sm border-2 border-[#5d5548] font-bold text-[#e5e1d8] hover:border-[#ffd700]">
              Đăng xuất
            </button>
          </form>
        </div>
      </details>
    );
  }

  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-sm px-3 py-2 font-bold hover:bg-[#2a2824]">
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
          className="h-10 rounded-sm border-2 border-[#51493d] bg-[#11100f] px-3 text-sm text-[#f4efe4] outline-none focus:border-[#ffd700]"
        />
        <input
          name="password"
          type="password"
          placeholder="Mật khẩu"
          className="h-10 rounded-sm border-2 border-[#51493d] bg-[#11100f] px-3 text-sm text-[#f4efe4] outline-none focus:border-[#ffd700]"
        />
        <button className="h-10 rounded-sm border-2 border-[#0f0d08] bg-[#ffd700] font-extrabold text-[#17130a]">
          Đăng nhập
        </button>
        <p className="text-xs text-[#9c927f]">Demo admin: admin / admin</p>
      </form>
    </details>
  );
}
