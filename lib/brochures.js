/* PDFs emailed automatically to visitors who request a catalogue or brochure.
   Key = the button's data-lead text; value = the file under public/.
   To add a brochure: put the PDF in public/assets/docs/brochures/ (lowercase name, e.g. prokool-brochure.pdf)
   and add a line here. Brochures not listed are not emailed; the visitor is told our team will send it. */
export const BROCHURE_PDFS = {
  'Product Catalogue': '/assets/docs/nutranovel-catalogue.pdf',
  'Metasync Brochure': '/assets/docs/metasync-brochure.pdf',
};
