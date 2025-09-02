
export const dynamic = 'force-dynamic';

// async function getCenterData(id: string): Promise<ICenter | null> {
//   try {
//     const response = await fetch(`https://backend.fati.uz/markazlar-bolimlar/markaz/${id}`, {
//       // next: { revalidate: 3600 },
//       cache: 'no-store',
//     });

//     if (!response.ok) {
//       return null;
//     }

//     return response.json();
//   } catch (error) {
//     console.error('Error fetching center data:', error);
//     return null;
//   }
// }

// export async function generateStaticParams() {
//   try {
//     const response = await fetch(`https://backend.fati.uz/markazlar-bolimlar/markazlar-list`);
//     const centers: ICenter[] = await response.json();

//     return centers.map((center) => ({
//       id: center.id.toString(),
//     }));
//   } catch (error) {
//     console.error('Error generating static params:', error);
//     return [];
//   }
// }

// export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
//   const center = await getCenterData(params.id);

//   if (!center) {
//     return {
//       title: 'Markaz topilmadi',
//     };
//   }

//   return {
//     title: center.title,
//     description: center.content?.replace(/<[^>]*>/g, '').substring(0, 160) || '',
//     openGraph: {
//       title: center.title,
//       description: center.content?.replace(/<[^>]*>/g, '').substring(0, 160) || '',
//       images: [center.image],
//     },
//   };
// }

export default async function CenterDetailPage({ params }: { params: { id: string } }) {
  // const center = await getCenterData(params.id);

  // if (!center) {
  //   notFound();
  // }

  return (
    <>
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[560px] ">
       page
      </div>
    </>
  );
}
