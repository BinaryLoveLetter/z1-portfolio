import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Users,
} from "lucide-react";
import { allProjects, getProjectBySlug } from "@/data/projects";
import { projectStatusText, projectStatusClass } from "@/data/types";
import { siteConfig } from "@/data/site";
import SmartLink from "@/components/SmartLink";

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "项目不存在 - NewHuman",
    };
  }

  const url = `${siteConfig.url}/apps/${params.slug}`;

  return {
    title: `${project.title} - NewHuman 项目中心`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url,
      type: "website",
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-30">
          <Image
            src={project.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-black/30 px-3 py-2 text-sm text-gray-300 transition-colors hover:border-primary/50 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            返回项目中心
          </Link>

          <div className="grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-md border px-3 py-1 text-sm font-medium ${
                    projectStatusClass[project.status]
                  }`}
                >
                  {projectStatusText[project.status]}
                </span>
                <span className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-sm text-gray-300">
                  {project.year}
                </span>
              </div>
              <p className="mb-3 text-lg font-medium text-primary">
                {project.tagline}
              </p>
              <h1 className="max-w-3xl text-4xl font-bold tracking-normal text-white md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
                {project.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.live ? (
                  <SmartLink
                    href={project.links.live}
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-primary-light"
                  >
                    在线体验
                    <ExternalLink className="h-4 w-4" />
                  </SmartLink>
                ) : (
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-primary-light"
                  >
                    申请内测
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                {project.links.docs && (
                  <SmartLink
                    href={project.links.docs}
                    className="inline-flex items-center gap-2 rounded-md border border-white/10 px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    查看文档
                  </SmartLink>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-black/40 p-5 backdrop-blur">
              <div className="mb-4 text-sm font-medium text-gray-400">
                产品定位
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Users className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <div className="text-sm text-gray-500">目标用户</div>
                    <p className="mt-1 text-gray-200">{project.audience}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Sparkles className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <div className="text-sm text-gray-500">核心价值</div>
                    <p className="mt-1 text-gray-200">{project.value}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold text-white">当前阶段</h2>
          <p className="mt-4 text-lg leading-8 text-gray-300">{project.stage}</p>

          <h2 className="mt-12 text-2xl font-semibold text-white">主要能力</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-gray-300">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-xl font-semibold text-white">下一步</h2>
          <div className="mt-5 space-y-4">
            {project.nextSteps.map((step, index) => (
              <div key={step} className="flex gap-3">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-primary/10 text-sm font-semibold text-primary">
                  {index + 1}
                </div>
                <p className="pt-1 text-sm leading-6 text-gray-300">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-white/10 pt-5">
            <div className="mb-3 text-sm text-gray-500">技术栈</div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-sm text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
