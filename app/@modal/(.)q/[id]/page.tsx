import { getAllIds } from "@/lib/questions";
import { QuestionDetail } from "@/components/question-detail";
import { Modal } from "@/components/modal";

export async function generateStaticParams() {
  return (await getAllIds()).map((id) => ({ id: String(id) }));
}

// Intercepted: the same URL, shown as a modal during client navigation
export default async function QuestionModal({ params }: PageProps<"/q/[id]">) {
  const { id } = await params;
  return (
    <Modal>
      <QuestionDetail id={Number(id)} />
    </Modal>
  );
}
