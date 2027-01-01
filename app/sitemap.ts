import { MetadataRoute } from 'next';
import { getActiveCoaches } from '@/lib/api';
import { getCoachPath } from '@/lib/coach-slug';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const coaches = await getActiveCoaches();

  const coachEntries: MetadataRoute.Sitemap = coaches.map((coach) => ({
    url: `https://trainifypro.com${getCoachPath(coach, coaches)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [
    {
      url: 'https://trainifypro.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://trainifypro.com/coaches',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: 'https://trainifypro.com/privacy',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://trainifypro.com/terms',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://trainifypro.com/delete-account',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    ...coachEntries,
  ];
}
