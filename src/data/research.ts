export interface Ref { y: number; t: string; m: string; l?: [string, string][] }
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const z = (id: number) => `https://doi.org/10.5281/zenodo.${id}`;

export const publications: Ref[] = [
  { y: 2026, t: 'A sketch of Hadza grammar', m: 'Andrew Harvey, Richard Griscom and Jeremy Coburn. Studies in African Linguistics 55.', l: [['Announcement', 'https://www.sas.rochester.edu/lin/news/2026-09-24-coburn.html']] },
  { y: 2023, t: 'The form of emotions: the phonetics and morphology of interjections in Hadza', m: 'Alexander Andrason, Andrew Harvey and Richard Griscom. Poznan Studies in Contemporary Linguistics 59(2), 289–314.', l: [['DOI', 'https://doi.org/10.1515/psicl-2022-1037']] },
  { y: 2022, t: 'Supporting linguistic data collection from afar: a mobile metadata system', m: 'Richard T. Griscom. Language Documentation & Conservation 16, 98–119.', l: [['Article', 'https://scholarspace.manoa.hawaii.edu/items/c7927394-80b2-46a9-9c57-1ae6961e3fad']] },
  { y: 2021, t: 'Acoustic features of Hadza clicks', m: 'Didier Demolin, Andrew Harvey, Richard Griscom and Alain Ghio. Journal of the Acoustical Society of America 150(4), A68. Meeting abstract.', l: [['DOI', 'https://doi.org/10.1121/10.0007649']] },
  { y: 2020, t: 'Mobilizing metadata: Open Data Kit (ODK) for language resource development in East Africa', m: 'Richard T. Griscom. First Workshop on Resources for African Indigenous Languages (RAIL), LREC 2020, 31–35.', l: [['Paper', 'https://aclanthology.org/2020.rail-1.6']] },
  { y: 2020, t: 'Rift Valley Bibliography, version 1.2', m: 'Richard T. Griscom and Andrew Harvey (eds.).', l: [['DOI', z(3738983)]] },
  { y: 2019, t: 'Topics in Asimjeeg Datooga verbal morphosyntax', m: 'Richard T. Griscom. PhD dissertation, University of Oregon.', l: [['Dissertation', 'https://scholarsbank.uoregon.edu/xmlui/handle/1794/24939']] },
  { y: 2018, t: 'Report of Language Endangerment Workshop: Babati, July 2018', m: 'Richard T. Griscom, Andrew Harvey and Rachel Lindfield. In English and Swahili.', l: [['DOI', z(2529349)]] },
  { y: 2017, t: 'Non-uniform syllable weight in Southern Kenyan Maa (Maasai)', m: 'Richard Griscom and Doris L. Payne. In Syllable Weight in African Languages, John Benjamins, 143–160.', l: [['DOI', 'https://doi.org/10.1075/cilt.338.09gri']] },
  { y: 2015, t: 'The diachronic developments of KI constructions in the Luo and Koman families', m: 'Richard T. Griscom. In Nilo-Saharan: Models and Descriptions, Rüdiger Köppe.', l: [['Pre-print', 'https://www.dropbox.com/s/g9y0y9sj80l0ibg/Chapter%2021%20Griscom%20%281%29%20%281%29.pdf?dl=0']] },
];

export const resources: Ref[] = [
  { y: 2021, t: 'Hadza language archive', m: 'Language and cultural material from the Hadzabe people of Eyasi, with Andrew Harvey. Endangered Languages Archive.', l: [['Archive', 'https://www.elararchive.org/dk05970618/']] },
  { y: 2020, t: 'Omaiyo language resources', m: 'Text data for an unclassified language of northern Tanzania.', l: [['OSF', 'https://osf.io/jwqta/']] },
  { y: 2018, t: 'Documentation of Asimjeeg Datooga', m: 'Endangered Languages Archive.', l: [['Archive', 'https://elar.soas.ac.uk/Collection/MPI971096']] },
];

export const tools: Ref[] = [
  { y: 2021, t: 'WebElicit', m: 'A web app that time-aligns text with speech while you record.', l: [['Try it', 'https://rgriscom.github.io/WebElicit/'], ['Code', 'https://github.com/rgriscom/WebElicit']] },
  { y: 2021, t: 'Hadza-Aligner', m: 'A forced-alignment speech model for Hadza.', l: [['Code', 'https://github.com/rgriscom/Hadza-Aligner']] },
  { y: 2021, t: 'Elicited Linguistic Data Wrangler', m: 'Turns elicited language data into time-aligned annotations.', l: [['Code', 'https://github.com/rgriscom/Elicited-Linguistic-Data-Wrangler']] },
  { y: 2021, t: 'LingMetaX', m: 'Converts linguistic metadata from CSV to Lameta XML.', l: [['Code', 'https://github.com/rgriscom/LingMetaX']] },
];

export const talks: Ref[] = [
  { y: 2020, t: 'Collaborative language documentation with remote endangered language communities', m: 'University of Oregon, 13 November 2020.', l: [['Slides', 'https://www.dropbox.com/s/b4uc850xrrskhxt/Griscom%20%282020%29%20Collaborative%20language%20documentation%20with%20remote%20endangered%20language%20communities.pdf?dl=0']] },
  { y: 2020, t: 'Bush2Town: community-based research with the Hadza and Ihanzu', m: 'Rift Valley Network Webinar Series, 9 September 2020.', l: [['Video', yt('-SGxp_7MzMA')], ['DOI', z(4022304)]] },
  { y: 2020, t: 'Who are the Hadza? A linguistic perspective', m: 'With Andrew Harvey. CALL 50, Leiden University, 31 August 2020.', l: [['Video', yt('Z-PelndG_vo')], ['DOI', z(4021116)]] },
  { y: 2020, t: 'Open Data Kit (ODK) for mobile linguistic metadata entry', m: 'Digital Humanities Benelux, 6 June 2020.', l: [['Abstract', 'https://zenodo.org/record/3871516']] },
  { y: 2020, t: 'Our tongues are rare: the mysterious Dorobo language known as Omaiyo', m: 'Rift Valley Network Webinar Series, 20 May 2020.', l: [['Video', yt('Dx57dLWlcdI')], ['DOI', z(3835598)], ['Slides', 'https://www.dropbox.com/s/xgo47cilrk7kq2o/2020-05-20%20RVN%20Omaiyo%20presentation.pdf?dl=0']] },
  { y: 2020, t: 'Mobilizing metadata: Open Data Kit for language resource development in East Africa', m: 'RAIL workshop, 11 May 2020.', l: [['Video', 'https://videolectures.net/rail2020_griscom_mobilizing_metadata/'], ['Slides', 'https://www.dropbox.com/s/t2ff1ls01n0toxw/2020-05-11%20ODK%20Mobilizing%20Metadata.pdf?dl=0']] },
  { y: 2020, t: 'Retrospective of the RVN Webinar Series, year one', m: 'With Andrew Harvey. Rift Valley Network Webinar Series, 25 March 2020.', l: [['Video', yt('QeHgSbdD51A')], ['DOI', z(3730625)]] },
  { y: 2019, t: 'Hadza: a century of research', m: 'With Andrew Harvey. African Studies Association of Africa, Nairobi.', l: [['Video', yt('4RPZoFLNbnY')], ['DOI', z(3514345)]] },
  { y: 2019, t: 'Gorwaa, Hadza and Ihanzu: language contact, variation and linguistic inquiries in the Tanzanian Rift Valley Area', m: 'With Andrew Harvey. East Africa Day, Leiden University, 27 September 2019.', l: [['Video', yt('MXJEQJCONEM')]] },
  { y: 2019, t: 'Southern Nilotic impersonal constructions from a typological perspective', m: 'Rift Valley Network Webinar Series, 4 September 2019.' },
  { y: 2019, t: 'The Rift Valley Bibliography: an introduction', m: 'With Andrew Harvey and Jeremy Coburn. Rift Valley Network Webinar Series, 10 July 2019.', l: [['Video', yt('ZzE6gram1TE')]] },
  { y: 2019, t: 'Less lone wolf and more meerkat: how technology and collaboration are changing linguistic fieldwork', m: 'Linguistics colloquium, University of Oregon, 26 May 2019.', l: [['Slides', 'https://www.dropbox.com/s/aubb8qwevw5los5/Griscom%20%282019e%29%20Less%20lone%20wolf%20and%20more%20meerkat.pdf?dl=0']] },
  { y: 2019, t: 'Over two thousand reasons to study African linguistics', m: 'Guest lecture, University of Oregon, 1 May 2019.', l: [['Slides', 'https://www.dropbox.com/s/firyaich8qw21ja/Griscom%20%282019b%29%20Introduction%20to%20African%20Linguistics%20%28minimze%29.pdf?dl=0']] },
  { y: 2019, t: 'Linguistic diversity among the Datooga', m: 'Rift Valley Network Webinar Series, 1 May 2019.', l: [['Video', yt('FLnFEDb-W8I')]] },
  { y: 2019, t: 'Archives: features without a business plan', m: 'With H. Paterson. University of Oregon, 26 April 2019.', l: [['Handout', 'https://www.dropbox.com/s/wnjayk4e5udli1x/Archives_%20features%20without%20a%20business%20plan%20-%20%20Handout%20%28Endnotes%29.pdf?dl=0']] },
  { y: 2019, t: 'The Tanzanian Rift Valley Area: a prolegomenon for research and a network', m: 'With Andrew Harvey. Rift Valley Network Webinar Series, 20 March 2019.', l: [['Video', yt('DT1yO5MQh-Y')]] },
  { y: 2019, t: 'The digital notebook: a method for the rapid processing of elicited linguistic material', m: 'With Manuel Otero. ICLDC, Honolulu, 1 March 2019.', l: [['Audio', 'https://scholarspace.manoa.hawaii.edu/bitstream/10125/44796/44796.mp3'], ['Slides', 'https://scholarspace.manoa.hawaii.edu/bitstream/10125/44796/44796-b.pdf'], ['Handout', 'https://scholarspace.manoa.hawaii.edu/bitstream/10125/44796/44796-a.pdf']] },
];

export const media: Ref[] = [
  { y: 2020, t: 'Teamwork in the field', m: 'Field Notes podcast, episode 20, with Andrew Harvey.', l: [['Listen', 'https://fieldnotespod.com/2020/06/04/ep-20-andrew-harvey-richard-griscom-on-teamwork-in-the-field/']] },
  { y: 2020, t: 'Remote fieldwork', m: 'Field Notes podcast, episode 16.', l: [['Listen', 'https://fieldnotespod.com/2020/05/08/ep-16-remote-fieldwork-with-richard-t-griscom/']] },
  { y: 2020, t: 'Remote linguistic elicitation methods', m: 'Endangered Languages Archive Blog.', l: [['Read', 'https://blogs.soas.ac.uk/elar/2020/06/25/remote-linguistic-elicitation-methods/']] },
  { y: 2019, t: 'The Rift Valley Research Network: an introduction', m: 'With Andrew Harvey. Endangered Languages Archive Blog.', l: [['Read', 'https://blogs.soas.ac.uk/elar/2019/06/20/the-rift-valley-research-network-an-introduction/']] },
  { y: 2019, t: 'Tanzanian community event on language documentation and endangerment', m: 'With Andrew Harvey. Endangered Languages Archive Blog.', l: [['Read', 'https://blogs.soas.ac.uk/elar/2019/04/29/tanzanian-community-event-on-language-documentation-and-endangerment/']] },
];
