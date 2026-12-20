# CRBT: 14 offline website languages

Apply to the existing approved CRBT website update, not a fresh VibeZ project.

The public website includes English, French, Arabic, Portuguese, Swahili,
Amharic, Afrikaans, Zulu, Somali, Hausa, Yoruba, Igbo, Lingala and Nigerian Pidgin.
All 14 are selectable. Public page text is bundled locally, with no translation
API or API key required. The selected language is remembered locally. Arabic
uses the existing right-to-left page layout.

The operator names, product names, corporate identities and real contact
details are not translated. The Airtel portal retains its existing language
and authentication implementation. Translation text is an AI-generated draft;
native-speaker review is recommended before production publication.

## Install on Windows
1. Stop the Vite dev server (Ctrl+C).
2. Extract the ZIP, then copy its contents into the existing project root,
   accepting replacement of the matching files.
3. Run npm run build, then npm run dev.
4. Open the CRBT homepage and test the language dropdown across Home,
   Services, About and Contact Us.
5. After confirming the changes, commit and push as usual.

No existing application folders need to be deleted or renamed.
The old API endpoint may remain; the public translation provider no longer calls it.
For the existing Airtel back link, if it still says Back to VibeZ, edit only
that label to Back to CRBT in src/modules/airtel/components/layout/PageLayout.tsx.
