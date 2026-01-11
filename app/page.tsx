import { ImageList } from '@/features/images/components/ImageList';

export default function Home() {
  return (
    <div className="min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main>
            <h1 className="text-3xl font-bold text-center my-8">Infinite Gallery</h1>
            <ImageList/>
        </main>
    </div>
  );
}
