import { baseSiteUrl } from '@/services/api';


// Static routes
export default async function sitemap() {
  const staticRoutes = [
    {
      url: `${baseSiteUrl}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseSiteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseSiteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseSiteUrl}/doktorantura`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseSiteUrl}/international-relations`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    {
      url: `${baseSiteUrl}/news`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.7,
    },

    {
      url: `${baseSiteUrl}/resources`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },

    {
      url: `${baseSiteUrl}/kutubxona/adabiyotlar`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/kutubxona/manbalar`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/kutubxona/library-journal`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/kutubxona/avtoreferatlar`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/kengashlar/ilmiy-kengash`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/kengashlar/ilmiy-daraja-kengash`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/kengashlar/himoya-elonlari`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/kengashlar/yosh-olimlar`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/about/organization-structure`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseSiteUrl}/about/trade-union`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
  ];

  // const [news, centers, departments, seminarTypes]: [INews[], ICenter[], IDepartment[], ISeminarType[]] = await Promise.all([
  //   getNews(),
  //   getCenters(),
  //   getDepartments(),
  //   getSeminarTypes(),
  // ]);

  // const allCenters = centers.length
  //   ? centers.map((course: ICenter, i: number) => ({
  //       url: `${baseSiteUrl}/centers/${course.id}`,
  //       lastModified: new Date(),
  //       priority: 1,
  //       key: i,
  //     }))
  //   : [];


  return [...staticRoutes];
}
