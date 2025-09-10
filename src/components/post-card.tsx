export default function PostCard({ content }: { content: string }) {
  return <div className="bg-zinc-900 w-[300px] rounded-xl py-4 px-6 h-[400px] border-1 border-zinc-700 border-spacing-1 mx-auto text-white">{content}</div>;
}
