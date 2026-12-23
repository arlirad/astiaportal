import type { DocPage } from './docs/docs.model';
import { DOCS_BUILD } from './docs/docs-build';
import { DOCS_MANIFEST } from './docs/docs.manifest';

export interface NavLink {
  readonly label: string;
  readonly path: string;
  readonly fragment?: string;
}

export type CapabilityTone = 'tag-core' | 'tag-bounded' | 'tag-experimental';

export interface Capability {
  readonly title: string;
  readonly tag: string;
  readonly tone: CapabilityTone;
  readonly description: string;
}

export interface Snapshot {
  readonly value: string;
  readonly label: string;
}

export interface RoadmapItem {
  readonly title: string;
  readonly description: string;
  readonly area: string;
}

export interface CommandStep {
  readonly label: string;
  readonly code: string;
  readonly note: string;
}

export interface ResourceLink {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

export const GITHUB_URL = 'https://github.com/arlirad/astia';
export const REPOSITORY_REF = DOCS_BUILD.ref;
export const README_URL = `${GITHUB_URL}/blob/${REPOSITORY_REF}/README.md`;
export const ISSUES_URL = `${GITHUB_URL}/issues`;
export const LICENSE_URL = `${GITHUB_URL}/blob/${REPOSITORY_REF}/LICENSE`;

const repoBlob = (path: string): string => `${GITHUB_URL}/blob/${REPOSITORY_REF}/${path}`;

export const DOC_PAGES: readonly DocPage[] = DOCS_MANIFEST;

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Overview', path: '/', fragment: 'overview' },
  { label: 'Capabilities', path: '/', fragment: 'capabilities' },
  { label: 'Roadmap', path: '/', fragment: 'roadmap' },
  { label: 'Get started', path: '/', fragment: 'get-started' },
  { label: 'Documentation', path: '/documentation' },
];

export const SNAPSHOT: readonly Snapshot[] = [
  { value: 'C++20', label: 'Freestanding kernel' },
  { value: '12', label: 'Architecture ports' },
  { value: 'QEMU', label: 'PVH and EFI/UKI boot' },
  { value: 'MIT', label: 'Open source license' },
];

export const CAPABILITIES: readonly Capability[] = [
  {
    title: 'Typed kernel core',
    tag: 'Kernel',
    tone: 'tag-core',
    description:
      'A freestanding C++20 kernel with memory management, processes, signals, TTYs, UNIX sockets, and asynchronous I/O.',
  },
  {
    title: 'VFS and filesystems',
    tag: 'Storage',
    tone: 'tag-bounded',
    description:
      'initrd, devfs, tmpfs, and a loadable read-write ext2/ext3/ext4 module with journal replay and regular-file and directory mutation.',
  },
  {
    title: 'Native userspace',
    tag: 'Userspace',
    tone: 'tag-core',
    description:
      'Astia libc, init, daemond, and a growing set of coreutils, cross-built without the host C library.',
  },
  {
    title: 'Typed loadable modules',
    tag: 'Modules',
    tone: 'tag-bounded',
    description:
      'ET_REL modules use the public C++ registration contracts and generic device adapters.',
  },
  {
    title: 'Device foundations',
    tag: 'Drivers',
    tone: 'tag-experimental',
    description:
      'NVMe, VirtIO block, RTL8139, Ethernet/IPv4/UDP/TCP modules, experimental xHCI/HID, and a PS/2 keyboard.',
  },
  {
    title: 'QEMU-first workflows',
    tag: 'Toolchain',
    tone: 'tag-core',
    description:
      'An interactive native zsh, optional GNU nano, boot tests, and hardware-driver fixtures.',
  },
];

export const SUPPORTED: readonly string[] = [
  'x86_64 QEMU virt or pc platforms with PVH direct boot (production port)',
  'Twelve architecture ports - x86_64 production plus aarch64, armv7, i686, mips, mips64, ppc32, ppc64, riscv32, riscv64, sparc and sparc64 in bring-up',
  'Raw cpio initrds and single-member gzip or zstd containers',
  'Read-write ext2/ext3/ext4 regular-file and directory access',
  'Bounded Ethernet, IPv4/ICMP/ARP, UDP, and TCP modules with AF_INET sockets',
  'Native userspace built against the Astia libc and ABI',
];

export const NOT_GOALS: readonly string[] = [
  'A production-ready, general-purpose operating system',
  'A complete POSIX implementation',
  'General network conformance beyond the bounded IPv4/ICMP/ARP, UDP, TCP and PPP stack',
  'Portable hardware support or a general-purpose USB stack beyond the supported host and gadget controllers',
];

export const ROADMAP: readonly RoadmapItem[] = [
  {
    title: 'AArch64 virt progression',
    area: 'Platform',
    description:
      'Extend the bounded early-boot stage toward the generic kernel graph, userspace, and SMP.',
  },
  {
    title: 'Safe module-facing filesystem ownership',
    area: 'Kernel',
    description: 'Define safe ownership and mount APIs for loadable filesystem modules.',
  },
  {
    title: 'Broader architecture and platform policy',
    area: 'Platform',
    description: 'Extend policy providers beyond the supported x86_64 virt and pc targets.',
  },
  {
    title: 'Tighter process, AIO, and mapping ownership',
    area: 'Runtime',
    description:
      'Consolidate process, asynchronous I/O, and memory-mapping ownership boundaries.',
  },
];

export const COMMANDS: readonly CommandStep[] = [
  {
    label: 'Configure and build the kernel',
    code: `cmake -S kernel -B kernel/build \\
  -DARCH=x86_64 \\
  -DPLATFORM=virt \\
  -DBOOT=virt
cmake --build kernel/build`,
    note: 'Requires CMake 3.20+ and a C/C++ toolchain.',
  },
  {
    label: 'Boot the kernel in QEMU',
    code: './kernel/scripts/run-qemu.sh',
    note: 'Uses -kernel and a serial console. Stop the idle kernel with Ctrl-C.',
  },
  {
    label: 'Run the interactive userspace',
    code: `toolchain/init-userspace.sh
./toolchain/run-zsh-qemu.sh`,
    note: 'Initializes pinned userspace submodules first; the launcher is interactive.',
  },
];

export const RESOURCES: readonly ResourceLink[] = [
  {
    title: 'Project README',
    description: 'Build, boot, userspace, and testing workflows.',
    href: README_URL,
  },
  {
    title: 'Kernel guide',
    description: 'Kernel layout, APIs, and test conventions.',
    href: repoBlob('kernel/README.md'),
  },
  {
    title: 'Module ABI',
    description: 'Typed module contracts and loader details.',
    href: repoBlob('docs/7/module.md'),
  },
  {
    title: 'CTest suites',
    description: 'Deterministic test suites and external opt-ins.',
    href: repoBlob('docs/ctest.md'),
  },
  {
    title: 'Toolchain and userspace',
    description: 'Sysroot, zsh/nano builds, and POSIX harnesses.',
    href: repoBlob('toolchain/README.md'),
  },
  {
    title: 'Issues and contributions',
    description: 'Report a problem or follow active work.',
    href: ISSUES_URL,
  },
];

export const PREREQUISITES: readonly string[] = [
  'Git',
  'CMake 3.20+',
  'Clang and a C/C++ toolchain',
  'QEMU',
  'Python 3',
  'cpio, xxd, gzip, zstd',
];
