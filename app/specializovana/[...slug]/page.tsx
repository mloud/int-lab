import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ChapterOutlinePage from '@/components/curriculum/ChapterOutlinePage';
import LessonPlaceholderShell from '@/components/curriculum/LessonPlaceholderShell';
import {
  getDynamicSpecializovanaParams,
  resolveSpecializovanaDynamicRoute,
} from '@/registry/curriculum/dynamicSpecializovanaRoutes';

export const dynamicParams = false;

export function generateStaticParams() {
  return getDynamicSpecializovanaParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = resolveSpecializovanaDynamicRoute(slug);
  if (!entry) return {};
  return {
    title: entry.title,
  };
}

export default async function SpecializovanaDynamicPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const entry = resolveSpecializovanaDynamicRoute(slug);
  if (!entry) {
    notFound();
  }

  if (entry.kind === 'outline') {
    return (
      <ChapterOutlinePage
        chapterId={entry.chapterId}
        slug={entry.itemSlug}
        parent={entry.parent}
      />
    );
  }

  return <LessonPlaceholderShell {...entry.props} />;
}
