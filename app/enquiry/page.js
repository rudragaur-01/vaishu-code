import { enquiryPage } from "@/content/site";
import PageHero from "@/components/PageHero";
import EnquiryList from "@/components/EnquiryList";

export const metadata = {
  title: "Enquiry list",
  description: enquiryPage.text,
};

export default function EnquiryPage() {
  return (
    <>
      <PageHero title={enquiryPage.title} text={enquiryPage.text} crumbs={[{ label: "Enquiry list" }]} />
      <section className="section">
        <div className="container">
          <EnquiryList />
        </div>
      </section>
    </>
  );
}
