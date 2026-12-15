# Pune & Arabic SEO recovery — R1 inventory (docs only)

**Status:** documentation only. No catalogue, code, R2, deploy, DNS, Cloudflare, or secret changes.

| Ref | Value |
| --- | --- |
| Baseline `main` | `a6b27b2` (`a6b27b2`) |
| Release reference | `release/stage4-rsc-prod` @ `9714063` |
| Production R2 stamp (read-only) | `{"groups":{"en":"07c4130","ar":"07c4130"},"updatedAt":"07c4130"}` |

Companion machine-readable files:

- `docs/recovery/pune-ar-recovery-r1-inventory.json` — full doctor/hospital rows
- `docs/recovery/pune-ar-recovery-r1-acceptance-urls.json` — EN/AR URLs
- `docs/recovery/pune-ar-recovery-r1-comparison.json` — main / release / R2 comparison

---

## 1. Source comparison (ginger + Arabic overlays)

### English catalogue (`src/data/ginger-catalog.json`)

| Metric | main | release |
| --- | ---: | ---: |
| Doctors | 2400 | 2602 |
| Hospitals | 42 | 49 |
| Pune doctors | 0 | **202** |
| Pune hospitals | 0 | **7** |

### Arabic catalogue overlays (`content/ar/catalog-cms.json`)

| Metric | main Git | release Git | production R2 |
| --- | ---: | ---: | ---: |
| `doctorOverrides` | 2400 | 2602 | 2602 |
| `hospitalOverrides` | 42 | 49 | 49 |
| Pune doctors present | 0 | 202 | 202 |
| Pune hospitals present | 0 | 7 | 7 |
| Shared doctor keys with value diffs (main vs R2) | — | — | **16** (the planned 16 overlays) |

**Hard rule:** uploading current main Git `content/ar/catalog-cms.json` to production R2 would delete the 202 doctor + 7 hospital Pune overlays that exist only in R2 (and release).

### Arabic name maps (release-only keys)

| File | main | release | release-only count |
| --- | ---: | ---: | ---: |
| `src/data/hospital-names-ar.json` | 42 | 49 | 7 |
| `src/data/medical-oncologist-names-ar.json` | 86 | 96 | 10 |
| `src/data/surgical-oncologist-names-ar.json` | 130 | 142 | 12 |

Release-only hospital name keys (7):

- `lokmanya-hospital-chinchwad`
- `lokmanya-hospital-nigdi`
- `lokmanya-hospital-sb-road`
- `manipal-hospitals-baner`
- `sahyadri-super-speciality-hospital-deccan-gymkhana`
- `sahyadri-super-speciality-hospital-hadapsar`
- `sahyadri-super-speciality-hospital-nagar-road`

Arabic blog articles (`content/ar/articles`): main **73**, release **73**, same paths: **True** (SEO restore gap is catalogue publication, not article files).

---

## 2. Seven Pune hospitals

| Slug | Name | Doctors (release assoc.) | Image field |
| --- | --- | ---: | --- |
| `lokmanya-hospital-chinchwad` | Lokmanya Hospital - Chinchwad, Pune | 10 | **missing** |
| `lokmanya-hospital-nigdi` | Lokmanya Hospital - Nigdi, Pune | 13 | **missing** |
| `lokmanya-hospital-sb-road` | Lokmanya Hospital - S B Road, Pune | 32 | **missing** |
| `manipal-hospitals-baner` | Manipal Hospitals, Baner | 61 | **missing** |
| `sahyadri-super-speciality-hospital-deccan-gymkhana` | Sahyadri Super Speciality Hospital, Deccan Gymkhana | 63 | **missing** |
| `sahyadri-super-speciality-hospital-hadapsar` | Sahyadri Super Speciality Hospital, Hadapsar | 32 | **missing** |
| `sahyadri-super-speciality-hospital-nagar-road` | Sahyadri Super Speciality Hospital, Nagar Road | 42 | **missing** |

---

## 3. Image availability

- Doctors with image field present on release: **185**
- Of those, file present in release tree: **185**
- Doctors with **empty image field**: **17**

### Doctors without image fields (17)

| # | Slug | Name | Specialty | Hospital |
| ---: | --- | --- | --- | --- |
| 1 | `dr-amit-bhatt` | Dr. Amit Bhatt | Medical Oncology | `sahyadri-super-speciality-hospital-deccan-gymkhana` |
| 2 | `dr-amit-pande` | Dr. Amit Pande | Neurology | `lokmanya-hospital-nigdi` |
| 3 | `dr-borde-mandar-deepak` | Dr. Borde Mandar Deepak | Spine Surgery | `manipal-hospitals-baner` |
| 4 | `dr-chandrakant-upadhyay` | Dr. Chandrakant Upadhyay | Cardiology | `lokmanya-hospital-nigdi` |
| 5 | `dr-chetan-padghan` | Dr. Chetan Padghan | Neurology | `lokmanya-hospital-sb-road` |
| 6 | `dr-gajanan-chaudhari` | Dr. Gajanan Chaudhari | Urology | `lokmanya-hospital-chinchwad` |
| 7 | `dr-jignesh-taswala` | Dr. Jignesh Taswala | Ophthalmology | `sahyadri-super-speciality-hospital-nagar-road` |
| 8 | `dr-mamta-parade` | Dr. Mamta Parade | Gynecology | `lokmanya-hospital-chinchwad` |
| 9 | `dr-pranav-more` | Dr. Pranav More | Ophthalmology | `sahyadri-super-speciality-hospital-nagar-road` |
| 10 | `dr-prashant-chandrakant-mundhe` | Dr. Prashant Chandrakant Mundhe | Orthopedics | `lokmanya-hospital-chinchwad` |
| 11 | `dr-rahul-prakash-wagh` | Dr. Rahul Prakash Wagh | Surgical Oncology | `lokmanya-hospital-sb-road` |
| 12 | `dr-reshma-kshirsagar` | Dr. Reshma Kshirsagar | Cardiology | `lokmanya-hospital-sb-road` |
| 13 | `dr-satish-sawant` | Dr. Satish Sawant | Cardiology | `lokmanya-hospital-sb-road` |
| 14 | `dr-shardul-soman` | Dr. Shardul Soman | Spine Surgery | `lokmanya-hospital-sb-road` |
| 15 | `dr-shivani-baheti` | Dr. Shivani Baheti | Gynecology | `lokmanya-hospital-sb-road` |
| 16 | `dr-shivprakash-mehta` | Dr. Shivprakash Mehta | ENT | `lokmanya-hospital-sb-road` |
| 17 | `dr-yash-surendrakumar-mankoskar` | Dr. Yash Surendrakumar Mankoskar | Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` |

R2/R3 must either leave these without images, supply assets in a follow-up, or document placeholders — do not invent photos.

---

## 4. Complete doctor inventory (202)

Specialty counts:

- Orthopedics: 32
- Neurology: 18
- Cardiology: 16
- Neurosurgery: 14
- Surgical Oncology: 12
- Gynecology: 11
- ENT: 10
- Gastroenterology: 10
- Medical Oncology: 10
- Nephrology: 10
- Ophthalmology: 10
- Urology: 10
- Surgical Gastroenterology: 9
- Spine Surgery: 7
- Cardiac Surgery: 6
- Pulmonology: 5
- Hematology: 4
- Cosmetic Surgery: 3
- Radiation Oncology: 3
- Dentistry: 2

Hospital association counts (primary `hospitalSlug`):

- `sahyadri-super-speciality-hospital-deccan-gymkhana`: 59
- `manipal-hospitals-baner`: 56
- `sahyadri-super-speciality-hospital-nagar-road`: 26
- `sahyadri-super-speciality-hospital-hadapsar`: 25
- `lokmanya-hospital-sb-road`: 21
- `lokmanya-hospital-chinchwad`: 10
- `lokmanya-hospital-nigdi`: 5

| Slug | Name | Specialty | Hospital | Image |
| --- | --- | --- | --- | --- |
| `dr-aashish-arbat` | Dr. Aashish Arbat | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-abhay-kulkarni` | Dr. Abhay Kulkarni | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-abhijeet-palshikar` | Dr. Abhijeet Palshikar | Cardiology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-abhijeet-wahegaonkar` | Dr. Abhijeet Wahegaonkar | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-abhijit-agashe` | Dr. Abhijit Agashe | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-abhijit-balkrishna-jagdale-` | Dr. Abhijit Balkrishna Jagdale | Surgical Gastroenterology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-abhijit-giram` | Dr. Abhijit Giram | Hematology | `manipal-hospitals-baner` | yes |
| `dr-abhijit-joshi` | Dr. Abhijit Joshi | Cardiology | `manipal-hospitals-baner` | yes |
| `dr-advait-kothurkar` | Dr. Advait Kothurkar | Cardiac Surgery | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-ahilya-aghav` | Dr. Ahilya Aghav | Pulmonology | `lokmanya-hospital-sb-road` | yes |
| `dr-ajita-kendre` | Dr. Ajita Kendre | Radiation Oncology | `manipal-hospitals-baner` | yes |
| `dr-akshay-kashid` | Dr. Akshay Kashid | Cardiology | `manipal-hospitals-baner` | yes |
| `dr-ambarish-mathesul` | Dr. Ambarish Mathesul | Orthopedics | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-amit-bhatt` | Dr. Amit Bhatt | Medical Oncology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | **none** |
| `dr-amit-dhakoji` | Dr. Amit Dhakoji | Neurosurgery | `manipal-hospitals-baner` | yes |
| `dr-amit-pande` | Dr. Amit Pande | Neurology | `lokmanya-hospital-nigdi` | **none** |
| `dr-amit-parasnis` | Dr. Amit Parasnis | Surgical Oncology | `manipal-hospitals-baner` | yes |
| `dr-ammbalal-gurram` | Dr. Ammbalal Gurram | Gynecology | `manipal-hospitals-baner` | yes |
| `dr-amol-tapadia` | Dr. Amol Tapadia | Orthopedics | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-anagha-behere` | Dr. Anagha Behere | Ophthalmology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-anand-dharaskar` | Dr. Anand Dharaskar | Urology | `manipal-hospitals-baner` | yes |
| `dr-anand-jadhav` | Dr. Anand Jadhav | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-aniket-payagude` | Dr. Aniket Payagude | Surgical Gastroenterology | `manipal-hospitals-baner` | yes |
| `dr-anil-godbole` | Dr. Anil Godbole | Nephrology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-aniruddha-bhosale` | Dr. Aniruddha Bhosale | Surgical Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-annapoorna-kalia` | Dr. Annapoorna Kalia | Cardiology | `lokmanya-hospital-chinchwad` | yes |
| `dr-anup-bansode` | Dr. Anup Bansode | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-anup-bende` | Dr. Anup Bende | Neurology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-apurv-deshpande` | Dr. Apurv Deshpande | Surgical Gastroenterology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-aradhana-chauhan` | Dr. Aradhana Chauhan | Neurology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-ashish-bhave` | Dr. Ashish Bhave | Urology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-asma-sadique-pathan` | Dr. Asma Pathan | Medical Oncology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-atul-d-sajgure` | Dr. Atul D. Sajgure | Nephrology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-balaji-nalwad` | Dr. Balaji Nalwad | Gynecology | `manipal-hospitals-baner` | yes |
| `dr-bhavana-mangal` | Dr. Bhavana Mangal | Gynecology | `manipal-hospitals-baner` | yes |
| `dr-bhushan-ganvir` | Dr. Bhushan Ganvir | Orthopedics | `lokmanya-hospital-chinchwad` | yes |
| `dr-bhushan-s-bhalgat` | Dr. Bhushan S. Bhalgat | Surgical Oncology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-bipin-vibhute` | Dr. Bipin Vibhute | Nephrology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-borde-mandar-deepak` | Dr. Borde Mandar Deepak | Spine Surgery | `manipal-hospitals-baner` | **none** |
| `dr-chandrakant-lahane` | Dr. Chandrakant Lahane | Hematology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-chandrakant-upadhyay` | Dr. Chandrakant Upadhyay | Cardiology | `lokmanya-hospital-nigdi` | **none** |
| `dr-charuchandra-joshi` | Dr. Charuchandra Joshi | Gynecology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-charudutt-apte` | Dr. Charudutt Apte | Neurosurgery | `lokmanya-hospital-nigdi` | yes |
| `dr-charusheela-sabane` | Dr. Charusheela Sabane | Gynecology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-chetan-padghan` | Dr. Chetan Padghan | Neurology | `lokmanya-hospital-sb-road` | **none** |
| `dr-chetankumar-oswal` | Dr. Chetankumar Oswal | Gastroenterology | `lokmanya-hospital-chinchwad` | yes |
| `dr-chinmay-kumbhar` | Dr. Chinmay Kumbhar | Neurology | `manipal-hospitals-baner` | yes |
| `dr-deepa-divekar` | Dr. Deepa Divekar | Neurology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-dinesh-zirpe` | Dr. Dinesh Zirpe | Surgical Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-gajanan-chaudhari` | Dr. Gajanan Chaudhari | Urology | `lokmanya-hospital-chinchwad` | **none** |
| `dr-gaurav-chamania` | Dr. Gaurav Chamania | ENT | `manipal-hospitals-baner` | yes |
| `dr-gauri-barve` | Dr. Gauri Barve | Gynecology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-girija-ghate` | Dr. Girija Ghate | ENT | `manipal-hospitals-baner` | yes |
| `dr-harsha-jain-sahyadri-pune` | Dr. Harsha Jain | Pulmonology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-harshad-prabhakar-patankar` | Dr. Harshad Prabhakar Patankar | Orthopedics | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-hemant-k-chaudhary` | Dr. Hemant K Chaudhary | Cardiac Surgery | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-hemant-sant` | Dr. Hemant Sant | Neurology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-hrushikesh-mehata` | Dr. Hrushikesh Mehata | Spine Surgery | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-jagadish-shejul` | Dr. Jagadish Shejul | Radiation Oncology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-jagjeet-deshmukh` | Dr. Jagjeet Deshmukh | Cardiology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-jaydev-panchawagh` | Dr. Jaydev Panchawagh | Neurosurgery | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-jayjeet-lokhande` | Dr. Jayjeet Lokhande | ENT | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-jignesh-taswala` | Dr. Jignesh Taswala | Ophthalmology | `sahyadri-super-speciality-hospital-nagar-road` | **none** |
| `dr-josna-sabnis` | Dr. Josna Sabnis | Neurosurgery | `lokmanya-hospital-sb-road` | yes |
| `dr-joy-ghose` | Dr. Joy Ghose | Surgical Oncology | `lokmanya-hospital-sb-road` | yes |
| `dr-juie-ashish-dhavale` | Dr. Juie Ashish Dhavale | Dentistry | `manipal-hospitals-baner` | yes |
| `dr-kalpesh-saswade` | Dr. Kalpesh Saswade | Urology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-kalyani-vks` | Dr. Kalyani V.K.S. | Ophthalmology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-kannan-subramanian` | Dr. Kannan Subramanian | Hematology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-kedar-kulkarni` | Dr. Kedar Kulkarni | Cardiology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-ketan-pai` | Dr. Ketan Pai | Urology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-kiran-shinde` | Dr. Kiran Shinde | Gastroenterology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-kiran-urabinahatti` | Dr. Kiran Urabinahatti | Surgical Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-ksheetij-kothari` | Dr. Ksheetij Kothari | Gastroenterology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-kuldeep-dole` | Dr. Kuldeep Dole | Ophthalmology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-lakhan-kashyap` | Dr. Lakhan Kashyap | Medical Oncology | `manipal-hospitals-baner` | yes |
| `dr-lomesh-bhirud` | Dr. Lomesh Bhirud | Neurology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-mahesh-rokade` | Dr. Mahesh Rokade | Nephrology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-mahima-kharbanda` | Dr. Mahima Kharbanda | Medical Oncology | `lokmanya-hospital-sb-road` | yes |
| `dr-mamta-parade` | Dr. Mamta Parade | Gynecology | `lokmanya-hospital-chinchwad` | **none** |
| `dr-manan-doshi` | Dr. Manan Doshi | Nephrology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-mangesh-mekha` | Dr. Mangesh Mekha | Medical Oncology | `manipal-hospitals-baner` | yes |
| `dr-mangesh-udar` | Dr. Mangesh Udar | Neurology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-manish-mali` | Dr. Manish Mali | Nephrology | `lokmanya-hospital-nigdi` | yes |
| `dr-manish-pathak` | Dr. Manish Pathak | Surgical Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-manish-sabnis` | Dr. Manish Sabnis | Neurosurgery | `lokmanya-hospital-sb-road` | yes |
| `dr-manish-salunkhe` | Dr. Manish Salunkhe | Neurology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-manoj-bhise` | Dr. Manoj Bhise | Cardiology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-manoj-durairaj` | Dr. Manoj Durairaj | Cardiac Surgery | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-manoj-kolhe` | Dr. Manoj Kolhe | Gastroenterology | `manipal-hospitals-baner` | yes |
| `dr-manoj-raut` | Dr. Manoj Raut | Surgical Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-meetali-vaidya` | Dr. Meetali Vaidya | Dentistry | `lokmanya-hospital-sb-road` | yes |
| `dr-milind-gadkari` | Dr. Milind Gadkari | Cardiology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-milind-kulkarni` | Dr. Milind Kulkarni | Pulmonology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-mrunal-parab` | Dr. Mrunal Parab | Surgical Oncology | `manipal-hospitals-baner` | yes |
| `dr-mudit-maheshwari` | Dr. Mudit Maheshwari | Urology | `manipal-hospitals-baner` | yes |
| `dr-muzammil-ambekar` | Dr. Muzammil Ambekar | Neurosurgery | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-nagesh-dhadge` | Dr. Nagesh Dhadge | Pulmonology | `manipal-hospitals-baner` | yes |
| `dr-nana-jare` | Dr. Nana Jare | Ophthalmology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-nana-kunjir` | Dr. Nana Kunjir | Pulmonology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-narendra-vaidya` | Dr. Narendra Vaidya | Orthopedics | `lokmanya-hospital-chinchwad` | yes |
| `dr-nasli-r-icchaporia` | Dr. Nasli R Icchaporia | Neurology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-nikhil-jadhav` | Dr. Nikhil Jadhav | Orthopedics | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-nikhil-jayprakash-jillawar` | Dr. Nikhil Jayprakash Jillawar | Surgical Gastroenterology | `manipal-hospitals-baner` | yes |
| `dr-nikhil-likhate` | Dr. Nikhil Likhate | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-nikhila-sathe` | Dr. Nikhila Sathe | Ophthalmology | `manipal-hospitals-baner` | yes |
| `dr-nilesh-yeole` | Dr. Nilesh Yeole | Orthopedics | `lokmanya-hospital-sb-road` | yes |
| `dr-nitin-bhave` | Dr. Nitin Bhave | Surgical Oncology | `lokmanya-hospital-sb-road` | yes |
| `dr-nitin-pathak` | Dr. Nitin Pathak | Cardiac Surgery | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-pallav-bhatia` | Dr. Pallav Bhatia | Spine Surgery | `lokmanya-hospital-nigdi` | yes |
| `dr-parag-gulhane` | Dr. Parag Gulhane | Urology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-paras-r-borse` | Dr. Paras R Borse | Neurology | `manipal-hospitals-baner` | yes |
| `dr-parmanand-chawan` | Dr. Parmanand Chawan | ENT | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-pradeep-divate` | Dr. Pradeep Divate | Neurology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-pranav-more` | Dr. Pranav More | Ophthalmology | `sahyadri-super-speciality-hospital-nagar-road` | **none** |
| `dr-prasad-bhate` | Dr. Prasad Bhate | Gastroenterology | `manipal-hospitals-baner` | yes |
| `dr-prashant-chandrakant-mundhe` | Dr. Prashant Chandrakant Mundhe | Orthopedics | `lokmanya-hospital-chinchwad` | **none** |
| `dr-pravin-bhosale` | Dr. Pravin Bhosale | ENT | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-priya-palimkar` | Dr. Priya Palimkar | Cardiology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-radhika-chavan` | Dr. Radhika Chavan | Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-rahul-bhausaheb-pathade` | Dr. Rahul Pathade | Medical Oncology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-rahul-chaudhari` | Dr. Rahul Chaudhari | Spine Surgery | `manipal-hospitals-baner` | yes |
| `dr-rahul-dalal` | Dr. Rahul Dalal | Cosmetic Surgery | `manipal-hospitals-baner` | yes |
| `dr-rahul-magar` | Dr. Rahul Magar | ENT | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-rahul-prakash-wagh` | Dr. Rahul Prakash Wagh | Surgical Oncology | `lokmanya-hospital-sb-road` | **none** |
| `dr-rahul-wagh` | Dr. Rahul Wagh | Surgical Oncology | `manipal-hospitals-baner` | yes |
| `dr-rajesh-kaushish` | Dr. Rajesh Kaushish | Cardiac Surgery | `lokmanya-hospital-sb-road` | yes |
| `dr-rajiv-sethi` | Dr. Rajiv Sethi | Cardiology | `manipal-hospitals-baner` | yes |
| `dr-rakesh-patil` | Dr. Rakesh Patil | Orthopedics | `lokmanya-hospital-chinchwad` | yes |
| `dr-rakshit-ahuja` | Dr. Rakshit Ahuja | Urology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-ranjeet-deshmukh` | Dr. Ranjit Deshmukh | Neurosurgery | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-rashmi-bhamare` | Dr. Rashmi Bhamare | Gynecology | `manipal-hospitals-baner` | yes |
| `dr-reshma-kshirsagar` | Dr. Reshma Kshirsagar | Cardiology | `lokmanya-hospital-sb-road` | **none** |
| `dr-ritesh-bhalla` | Dr. Ritesh Bhalla | Neurosurgery | `lokmanya-hospital-chinchwad` | yes |
| `dr-rituparna-suresh-shinde` | Dr. Rituparna Suresh Shinde | Cardiology | `lokmanya-hospital-sb-road` | yes |
| `dr-robert-lobo` | Dr. Robert Lobo | ENT | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-sachin-karkamkar` | Dr. Sachin Karkamkar | Orthopedics | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-sachin-mahajan` | Dr. Sachin Mahajan | Neurosurgery | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-sachin-pathak` | Dr. Sachin Pathak | Spine Surgery | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-sachin-patil` | Dr. Sachin Patil | Nephrology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-sachin-tapasvi` | Dr. Sachin Tapasvi | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-sadique-pathan` | Dr. Sadique Pathan | Neurology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-sagar-daiv` | Dr. Sagar Daiv | Cosmetic Surgery | `manipal-hospitals-baner` | yes |
| `dr-sanjay-chauhan` | Dr. Sanjay Chavan | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-sanjay-hunugundmath` | Dr. Sanjay Hunugundmath | Radiation Oncology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-sanjay-kisan-pawar` | Dr. Sanjay Kisan Pawar | Neurology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-santosh-philip` | Dr. Santosh Philip | Orthopedics | `lokmanya-hospital-sb-road` | yes |
| `dr-sarang-gotecha` | Dr. Sarang Gotecha | Neurosurgery | `manipal-hospitals-baner` | yes |
| `dr-sarang-rote` | Dr. Sarang Rote | Neurosurgery | `manipal-hospitals-baner` | yes |
| `dr-satish-kale` | Dr. Satish kale | Orthopedics | `lokmanya-hospital-sb-road` | yes |
| `dr-satish-mane` | Dr. Satish Mane | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-satish-sawant` | Dr. Satish Sawant | Cardiology | `lokmanya-hospital-sb-road` | **none** |
| `dr-saurabh-khiste` | Dr. Saurabh Khiste | Nephrology | `manipal-hospitals-baner` | yes |
| `dr-shailesh-naik` | Dr. Shailesh Naik | Surgical Oncology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-shardul-soman` | Dr. Shardul Soman | Spine Surgery | `lokmanya-hospital-sb-road` | **none** |
| `dr-shashikant-apte` | Dr. Shashikant Apte | Hematology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-sheetal-mahajani` | Dr. Sheetal Mahajani | Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-shilpy-dolas` | Dr. Shilpy Dolas | Surgical Oncology | `manipal-hospitals-baner` | yes |
| `dr-shivani-baheti` | Dr. Shivani Baheti | Gynecology | `lokmanya-hospital-sb-road` | **none** |
| `dr-shivprakash-mehta` | Dr. Shivprakash Mehta | ENT | `lokmanya-hospital-sb-road` | **none** |
| `dr-shona-nag` | Dr. Shona Nag | Medical Oncology | `lokmanya-hospital-chinchwad` | yes |
| `dr-shrikant-mhaskar` | Dr. Shrikant Mhaskar | Urology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-shriniwas-kulkarni` | Dr. Shriniwas Kulkarni | Medical Oncology | `lokmanya-hospital-sb-road` | yes |
| `dr-shrirang-ranade` | Dr. Shrirang Ranade | Cardiac Surgery | `manipal-hospitals-baner` | yes |
| `dr-shruti-satish-vadke` | Dr. Shruti Satish Vadke | Neurology | `manipal-hospitals-baner` | yes |
| `dr-sinukumar-bhaskaran` | Dr. Sinukumar Bhaskaran | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-siraj-basade` | Dr. Siraj Basade | Neurosurgery | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-srikanth-madikattu` | Dr. Srikanth Madikattu | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-suhas-mondhe` | Dr. Suhas Mondhe | Nephrology | `manipal-hospitals-baner` | yes |
| `dr-suhas-wagle` | Dr. Suhas Wagle | Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-sujata-sai` | Dr. Sujata Sai | Surgical Oncology | `lokmanya-hospital-sb-road` | yes |
| `dr-sumit-bhatti` | Dr. Sumit Bhatti | ENT | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-sunil-chillashetty` | Dr. sunil chillashetty | Medical Oncology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-sunil-sathe` | Dr. Sunil Sathe | Cardiology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-suraj-bhujbal` | Dr. Suraj Bhujbal | Orthopedics | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-surajkumar-lathiya` | Dr. Surajkumar Lathiya | Neurosurgery | `manipal-hospitals-baner` | yes |
| `dr-surendra-patil` | Dr. Surendra Patil | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-suresh-patil` | Dr. Suresh Patil | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-sushrut-badve` | Dr. Sushrut Badve | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-suyog-doshi` | Dr. Suyog Doshi | Neurology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-swaminathan-ravi` | Dr. Swaminathan Ravi | Cosmetic Surgery | `manipal-hospitals-baner` | yes |
| `dr-swanand-gholap` | Dr. Swanand Gholap | ENT | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-swatee-gaggare` | Dr. Swatee Gaggare | Gynecology | `manipal-hospitals-baner` | yes |
| `dr-tanmay-kulkarni` | Dr. Tanmay Kulkarni | Cardiology | `manipal-hospitals-baner` | yes |
| `dr-tarun-jeloka` | Dr. Tarun Jeloka | Nephrology | `manipal-hospitals-baner` | yes |
| `dr-tushar-deore` | Dr. Tushar Deore | Orthopedics | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-tushar-patil-sahyadri-pune` | Dr. Tushar Patil | Medical Oncology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-uday-pote` | Dr. Uday Pote | Spine Surgery | `manipal-hospitals-baner` | yes |
| `dr-ujwala-patil` | Dr. Ujwala Patil | Gynecology | `manipal-hospitals-baner` | yes |
| `dr-varsha-dharmadhikari` | Dr. Varsha Dharmadhikari | Ophthalmology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-vijay-parbatani` | Dr. Vijay Parbatani | Ophthalmology | `manipal-hospitals-baner` | yes |
| `dr-vikram-uttam-patil` | Dr. Vikram Uttam Patil | Gastroenterology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-vilas-shingare` | Dr. Vilas shingare | Neurology | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-vinay-kumar-gautam` | Dr. Vinay Kumar Gautam | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-vinayak-ghanate` | Dr. Vinayak Ghanate | Orthopedics | `manipal-hospitals-baner` | yes |
| `dr-vini-talwar` | Dr. Vini Talwar | Surgical Oncology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-vinod-gore` | Dr. Vinod Gore | Surgical Oncology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | yes |
| `dr-vishal-murkute` | Dr. Vishal Murkute | Orthopedics | `sahyadri-super-speciality-hospital-nagar-road` | yes |
| `dr-vishal-rokade` | Dr. Vishal Rokade | Neurosurgery | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-vishvesh-agarwal` | Dr. Vishvesh Agarwal | Ophthalmology | `sahyadri-super-speciality-hospital-hadapsar` | yes |
| `dr-yash-surendrakumar-mankoskar` | Dr. Yash Surendrakumar Mankoskar | Gastroenterology | `sahyadri-super-speciality-hospital-deccan-gymkhana` | **none** |
| `dr-yogesh-kaje` | Dr. Yogesh Kaje | Urology | `sahyadri-super-speciality-hospital-hadapsar` | yes |

---

## 5. Acceptance URL list

Expected **HTTP 200** after R2 (Git) + R5/R6 (staging/prod deploy). Today on production these return **404**.

### City / facet URLs

| Kind | English | Arabic |
| --- | --- | --- |
| Doctors city | `/doctors/india/pune` | `/ar/doctors/india/pune` |
| Hospitals city | `/hospitals/india/pune` | `/ar/hospitals/india/pune` |

### Hospital profile URLs (7 × EN + AR)

| Slug | EN | AR |
| --- | --- | --- |
| `lokmanya-hospital-chinchwad` | `/hospitals/lokmanya-hospital-chinchwad` | `/ar/hospitals/lokmanya-hospital-chinchwad` |
| `lokmanya-hospital-nigdi` | `/hospitals/lokmanya-hospital-nigdi` | `/ar/hospitals/lokmanya-hospital-nigdi` |
| `lokmanya-hospital-sb-road` | `/hospitals/lokmanya-hospital-sb-road` | `/ar/hospitals/lokmanya-hospital-sb-road` |
| `manipal-hospitals-baner` | `/hospitals/manipal-hospitals-baner` | `/ar/hospitals/manipal-hospitals-baner` |
| `sahyadri-super-speciality-hospital-deccan-gymkhana` | `/hospitals/sahyadri-super-speciality-hospital-deccan-gymkhana` | `/ar/hospitals/sahyadri-super-speciality-hospital-deccan-gymkhana` |
| `sahyadri-super-speciality-hospital-hadapsar` | `/hospitals/sahyadri-super-speciality-hospital-hadapsar` | `/ar/hospitals/sahyadri-super-speciality-hospital-hadapsar` |
| `sahyadri-super-speciality-hospital-nagar-road` | `/hospitals/sahyadri-super-speciality-hospital-nagar-road` | `/ar/hospitals/sahyadri-super-speciality-hospital-nagar-road` |

### Doctor profile URLs (202 × EN + AR)

Full list: `docs/recovery/pune-ar-recovery-r1-acceptance-urls.json` (`doctors[].en` / `doctors[].ar`).

Pattern:

- English: `/doctors/{slug}`
- Arabic: `/ar/doctors/{slug}`

Staging sample (manual): first, ~50th, ~100th, ~150th, last doctor + all 7 hospitals + both city facets (see JSON `sample_for_manual_staging`).

---

## 6. Main-only features that must be preserved

Any R2/R3 cherry-pick from release must **not** regress:

| Feature | Evidence on baseline main | Preserve how |
| --- | --- | --- |
| IVF treatment page | slug `ivf-treatment-in-india`, EN `published`, AR `draft`, image `/uploads/treatments/ivf-treatment-in-india.webp` | Keep curated record + `public/uploads/treatments/ivf-treatment-in-india.webp` + tests |
| Bloom IVF bio | slug `bloom-ivf`, bio length 657, four nav links present: True | Keep ginger hospital bio + `bloom-ivf-bio.test.ts` |
| 11-treatment reconciliation | 11 slugs in `curated-11-reconcile-before-after.json` | Keep bodies + clinical related-link filters + tests |
| Blog content preservation | 112 articles (112 published) in `content/cms.json` | Do not replace with release’s older cms; keep R2-reconciled blog set |
| Arabic specialty hub parity | `specialty-pages/infertility-ivf.ts` on main: True | Do not delete specialty hubs / AR directory behaviour when adding Pune |
| WhatsApp enquiry | `src/lib/whatsapp-enquiry.ts` on main: True (absent on release tree) | Keep module and call sites; release merge would risk dropping it |
| Production deployment safeguards | stamp still `07c4130`; no R2 write in R1–R4 | Forbid prod R2/deploy until R6 approval; never upload AR catalog until Git ⊇ R2 Pune keys |

---

## 7. Acceptance criteria for R2, R3, R4

### R2 — English Pune catalogue + images (Git only)

- Net **+202** Pune doctors and **+7** Pune hospitals on `ginger-catalog.json` vs this baseline.
- All 209 slugs from this inventory present; no slug collisions with existing main rows.
- Bloom IVF bio and IVF curated treatment unchanged vs `a6b27b2`.
- All 11 reconciled treatment related lists unchanged vs `docs/recovery/curated-11-reconcile-before-after.json`.
- Blog article count on main remains ≥ baseline (112).
- Copy **185** release doctor image files listed with `imageInReleaseTree=true`; the **17** no-image doctors remain explicitly documented (no fake assets).
- Unit tests: Pune counts, hospital association integrity, image path existence for the 185.
- No production R2 write; no deploy.

### R3 — Arabic Git overlays + name maps (Git only; ⊇ R2)

- Git `doctorOverrides` ≥ **2602** and `hospitalOverrides` ≥ **49**.
- All **202** Pune doctor slugs and **7** hospital slugs present with `status=published` and required fields (`name`+`title`+`bio` doctors; bio or summary hospitals).
- `hospital-names-ar.json` includes all 7 Pune hospital keys; oncologist name maps include release-only keys needed for those specialties.
- Starting point for the Git AR catalog file must be **R2 or release** (superset), not current main (subset).
- The existing **16** non-Pune value diffs vs R2 remain unchanged in this PR (deferred to overlay-improvement plan).
- Tests lock overlay counts and Pune key presence.
- No production R2 write; no deploy.

### R4 — Arabic publication index & SEO verification harness

- Automated checks that locale publication state is `published` (not `missing`) for all 202+7 AR profile paths once R2+R3 data is on the branch.
- City facets `/ar/doctors/india/pune` and `/ar/hospitals/india/pune` evaluate as published under existing `facetIsPublished` rules (or document threshold gaps).
- Sample hreflang/sitemap helpers include restored AR profiles (not noindex-only).
- Regression: IVF AR remains draft; Bloom links still resolve; curated-11 + bloom + IVF unit tests still pass.
- No production R2 write; no deploy.

---

## 8. Proposed implementation dependencies

```
R1 (this PR, docs) ──▶ R2 (EN ginger + images)
                      └──▶ R3 (AR overlays + name maps ⊇ R2)
                             └──▶ R4 (publication/SEO tests)
                                    └──▶ R5 staging (separate approval)
                                           └──▶ R6 production (separate approval)
                                                  └──▶ R7 sixteen AR overlay improvements
```

- **Do not start R2** until owner approves this inventory.
- Do not cherry-pick or merge `release/stage4-rsc-prod` wholesale.
- Do not write production R2 or deploy in R2–R4.

