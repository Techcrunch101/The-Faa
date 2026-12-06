import { type ReactNode } from 'react'
import { PageHeader, useTitle } from '../components/ui'
import { SITE } from '../data/site'

const Page = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <PageHeader title={title} lead="Draft for legal review before launch." />
    <section className="section !pt-10"><div className="container-page max-w-3xl space-y-7 text-lg text-ink-soft [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-extrabold [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-6">{children}</div></section>
  </>
)

export function Privacy() {
  useTitle('Privacy Policy')
  return (
    <Page title="Privacy Policy">
      <p>This policy explains what personal information Financial Awareness Associates (FAA), jointly powered and supervised by TFAF and CFLE Africa, collects through this website and how it is used. It is a working draft and must be reviewed against the data protection laws of the countries where FAA operates (for example Ghana, Kenya, Nigeria, Uganda, South Africa and others) before launch.</p>
      <div><h2>What we collect</h2><ul><li>Registration forms: your name, contact details, country and area, and your answers to the needs assessment.</li><li>Contact form: your name, email and message.</li><li>For people under 18: a parent or guardian's name, relationship and contact details, and their consent.</li></ul></div>
      <div><h2>What we never ask for</h2><p>We never ask for bank PINs, passwords or account credentials. Please do not type them anywhere on this site.</p></div>
      <div><h2>How we use it</h2><ul><li>To process your registration or application and contact you about it.</li><li>In aggregated form, to understand community needs and plan programmes. This needs your consent on the form.</li><li>To send community updates, only if you opt in.</li></ul></div>
      <div><h2>Young people</h2><p>People under 18 can register only with a parent or guardian's consent, given before any personal details are entered. We contact the guardian to confirm before membership is activated, and we do not send marketing updates to under-18s.</p></div>
      <div><h2>Who can see it</h2><p>Only authorised FAA, TFAF and CFLE Africa administrators can view registrations. Access is role-based. We do not sell personal information.</p></div>
      <div><h2>Your choices</h2><p>You can ask to see, correct or delete your information, or withdraw consent for updates, by writing to <a className="font-semibold text-leaf-700 underline" href={`mailto:${SITE.email}`}>email us</a>.</p></div>
    </Page>
  )
}

export function Terms() {
  useTitle('Terms of Use')
  return (
    <Page title="Terms of Use">
      <p>By using this website you agree to these terms. This is a working draft and must be reviewed by a legal adviser before launch.</p>
      <div><h2>About FAA</h2><p>Financial Awareness Associates (FAA) is the implementation and mobilisation arm of the Improving Financial Awareness and Financial Literacy Movement, jointly powered and supervised by TFAF and CFLE Africa. It is not a separate or competing movement.</p></div>
      <div><h2>Educational purpose</h2><p>Content on this site is for general education and awareness. It is not personalised financial, investment, tax or legal advice. Please speak to a qualified professional before making financial decisions.</p></div>
      <div><h2>Using the site</h2><ul><li>Give accurate information in forms.</li><li>Do not submit passwords, PINs or bank account details.</li><li>Do not misuse the site or attempt to access areas you are not authorised to use.</li></ul></div>
      <div><h2>Links to other sites</h2><p>We link to resources run by others, including CFLE Africa. We are not responsible for their content.</p></div>
      <div><h2>Contact</h2><p>Questions about these terms: <a className="font-semibold text-leaf-700 underline" href={`mailto:${SITE.email}`}>email us</a>.</p></div>
    </Page>
  )
}
