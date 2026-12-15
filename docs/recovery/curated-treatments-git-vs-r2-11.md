# Git versus R2 curated-treatment differences (11 rows)

> **Separate workstreams.** This comparison does not choose values and must not be used to write the 11 records to production R2. The IVF hub (`ivf-treatment-in-india`) is out of scope here. Reconciliation of these 11 rows (if approved) lives on branch `cursor/curated-11-reconcile-a1a9`.

Status: **owner decision required**. This document does not choose a side.
Values are taken from `origin/main` `content/curated-treatments.json` and a
read-only GET of production R2 `content/curated-treatments.json`.

The IVF hub entry (`ivf-treatment-in-india`) is out of scope for this table;
it is R2-only today and is added by PR #79 separately.

| # | Treatment slug | Differing fields | Git value (summary) | R2 value (summary) | Owner decision |
|---|----------------|------------------|---------------------|--------------------|----------------|
| 1 | `breast-cancer-treatment-in-india` | relatedTreatmentSlugs, translations.en.editorialBody | relatedTreatmentSlugs git_only=["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india"] full=["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "breast-reconstruction-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "dendritic-cell-therapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india"] · editorialBody len=32006; at first diff: "20share%20breast%20cancer%20records%20for%20a%20treatment%20plan%20in%20India.)\n" | relatedTreatmentSlugs r2_only=[] full=["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "breast-reconstruction-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "brachytherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india", "dendritic-cell-therapy-in-india", "molecular-targeted-therapy-in-india"] · editorialBody len=32562; at first diff: "20share%20breast%20cancer%20records%20for%20a%20treatment%20plan%20in%20India.)\n\n## Related reading\n\nFor deeper decision support on pathways that often sit beside this page:\n\n- [Breast cancer surgery " | _pending_ |
| 2 | `prostate-cancer-treatment-in-india` | relatedTreatmentSlugs | relatedTreatmentSlugs git_only=["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "cyberknife-robotic-radiosurgery-in-india", "dendritic-cell-therapy-in-india"] full=["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "radical-prostatectomy-in-india", "radical-nephrectomy-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "dendritic-cell-therapy-in-india", "molecular-targeted-therapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india"] | relatedTreatmentSlugs r2_only=["chemotherapy-in-india"] full=["radical-prostatectomy-in-india", "radical-nephrectomy-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"] | _pending_ |
| 3 | `colon-cancer-treatment-in-india` | relatedTreatmentSlugs | relatedTreatmentSlugs git_only=["breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india"] full=["hipec-surgery-in-india", "pancreatic-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india"] | relatedTreatmentSlugs r2_only=[] full=["hipec-surgery-in-india", "intraperitoneal-chemotherapy-in-india", "pancreatic-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india", "dendritic-cell-therapy-in-india"] | _pending_ |
| 4 | `pancreatic-cancer-treatment-in-india` | relatedTreatmentSlugs | relatedTreatmentSlugs git_only=["breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "molecular-targeted-therapy-in-india"] full=["whipple-surgery-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india"] | relatedTreatmentSlugs r2_only=["hipec-surgery-in-india", "chemotherapy-in-india"] full=["whipple-surgery-in-india", "bile-duct-cancer-surgery-in-india", "colon-cancer-treatment-in-india", "hipec-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "chemotherapy-in-india"] | _pending_ |
| 5 | `whipple-surgery-in-india` | relatedTreatmentSlugs | relatedTreatmentSlugs git_only=["breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india"] full=["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india"] | relatedTreatmentSlugs r2_only=["chemotherapy-in-india"] full=["pancreatic-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "colon-cancer-treatment-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india", "chemotherapy-in-india"] | _pending_ |
| 6 | `hipec-surgery-in-india` | relatedTreatmentSlugs, translations.en.editorialBody | relatedTreatmentSlugs git_only=["cervical-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "breast-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india"] full=["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "breast-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "intraperitoneal-chemotherapy-in-india"] · editorialBody len=44292; at first diff: "and HIPEC over simple debulking surgery for resectable pseudomyxoma peritonei.\n\n### 2. Peritoneal Mesothelioma\n\nPeritoneal mesothelioma is a rare cancer arising from the peritoneum.\n\nFor carefully sel" | relatedTreatmentSlugs r2_only=["chemotherapy-in-india"] full=["colon-cancer-treatment-in-india", "ovarian-cancer-treatment-in-india", "intraperitoneal-chemotherapy-in-india", "chemotherapy-in-india"] · editorialBody len=45314; at first diff: "and HIPEC over simple debulking surgery for resectable pseudomyxoma peritonei.\n\nA dedicated patient guide covering symptoms, diagnosis, PCI, recovery and India planning ranges is published as [Pseudom" | _pending_ |
| 7 | `coronary-angioplasty-in-india` | relatedTreatmentSlugs, translations.en.editorialBody | relatedTreatmentSlugs git_only=["tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india"] full=["pacemaker-implantation-in-india", "tavr-in-india", "cabg-surgery-in-india", "heart-valve-replacement-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "heart-bypass-surgery-cost-in-india"] · editorialBody len=31249; at first diff: "onary-Artery-Bypass-Grafting) \u2014 neighbouring surgical revascularization sheet.\n\n**Last reviewed against the cited sources: September 2026.**\n\n## Medical Disclaimer\n\nThis page is intended for general e" | relatedTreatmentSlugs r2_only=["icd-device-implantation-in-india"] full=["cabg-surgery-in-india", "heart-valve-replacement-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "heart-bypass-surgery-cost-in-india"] · editorialBody len=31596; at first diff: "onary-Artery-Bypass-Grafting) \u2014 neighbouring surgical revascularization sheet.\n\n## Related reading\n\n- [Angioplasty cost in India](/blogs/angioplasty-cost-in-india)\n- [Angioplasty vs bypass surgery in " | _pending_ |
| 8 | `cabg-surgery-in-india` | relatedTreatmentSlugs, translations.en.editorialBody | relatedTreatmentSlugs git_only=["tricuspid-valve-replacement-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "tricuspid-valve-repair-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"] full=["coronary-angioplasty-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "aortic-balloon-valvuloplasty-in-india", "heart-valve-replacement-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india", "tricuspid-valve-repair-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"] · editorialBody len=48431; at first diff: "ividual patient's angiography, heart function, surgical risk and overall health." | relatedTreatmentSlugs r2_only=[] full=["coronary-angioplasty-in-india", "heart-valve-replacement-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "aortic-balloon-valvuloplasty-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "aortic-dissection-repair-in-india", "heart-bypass-surgery-cost-in-india"] · editorialBody len=48900; at first diff: "ividual patient's angiography, heart function, surgical risk and overall health.\n\n## Related reading\n\n- [Angioplasty vs bypass surgery in India](/blogs/angioplasty-vs-bypass-surgery-in-india)\n- [Heart" | _pending_ |
| 9 | `heart-valve-replacement-in-india` | relatedTreatmentSlugs, translations.en.editorialBody | relatedTreatmentSlugs git_only=["aortic-dissection-repair-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"] full=["tavr-in-india", "cabg-surgery-in-india", "aortic-balloon-valvuloplasty-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "coronary-angioplasty-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india", "tricuspid-valve-repair-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"] · editorialBody len=46125; at first diff: " patient's echocardiography, imaging, medical history and overall surgical risk." | relatedTreatmentSlugs r2_only=[] full=["tavr-in-india", "cabg-surgery-in-india", "coronary-angioplasty-in-india", "aortic-balloon-valvuloplasty-in-india", "mitral-valve-replacement-surgery-in-india", "tricuspid-valve-replacement-in-india", "tricuspid-valve-repair-in-india", "bentall-procedure-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india"] · editorialBody len=46462; at first diff: " patient's echocardiography, imaging, medical history and overall surgical risk.\n\n## Related reading\n\n- [Heart valve replacement cost in India](/blogs/heart-valve-replacement-cost-in-india)\n- [Questio" | _pending_ |
| 10 | `intraperitoneal-chemotherapy-in-india` | relatedTreatmentSlugs, translations.en.editorialBody | relatedTreatmentSlugs git_only=["adjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"] full=["hipec-surgery-in-india", "ovarian-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "adjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"] · editorialBody len=40119; at first diff: "eductive-Surgery-with-HIPEC) is **$18,000\u2013$40,000**, typically **10\u201321 nights**.\n\n\| Feature \| IP chemotherapy \| HIPEC \|\n\|---\|---\|---\|\n\| Full name \| Intraperitoneal chemotherapy \| Hyperthermic intraper" | relatedTreatmentSlugs r2_only=[] full=["hipec-surgery-in-india", "ovarian-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india"] · editorialBody len=40459; at first diff: "eductive-Surgery-with-HIPEC) is **$18,000\u2013$40,000**, typically **10\u201321 nights**. For how HIPEC differs from bloodstream chemotherapy, see [HIPEC vs Conventional Chemotherapy](/blogs/hipec-vs-conventio" | _pending_ |
| 11 | `chemotherapy-in-india` | translations.en.editorialBody | editorialBody len=34453; at first diff: "ative lists sit on [HIPEC surgery in India](/treatments/hipec-surgery-in-india).\n\n[Ask which route is planned for your regimen](/consult?treatment=chemotherapy-in-india)\n\n## What is a chemotherapy cyc" | editorialBody len=35053; at first diff: "ative lists sit on [HIPEC surgery in India](/treatments/hipec-surgery-in-india). A patient-facing comparison of heated intraperitoneal therapy versus systemic treatment is published as [HIPEC vs Conve" | _pending_ |

## Exact values per treatment

### 1. `breast-cancer-treatment-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "breast-reconstruction-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "dendritic-cell-therapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india"]`
  - **R2 (production):** `["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "breast-reconstruction-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "brachytherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india", "dendritic-cell-therapy-in-india", "molecular-targeted-therapy-in-india"]`
  - **Git-only slugs:** `["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india"]`
  - **R2-only slugs:** `[]`

- **Field:** `translations.en.editorialBody`
  - **Git length:** 32006
  - **R2 length:** 32562
  - **Git excerpt at first difference:**

```
20share%20breast%20cancer%20records%20for%20a%20treatment%20plan%20in%20India.)

```

  - **R2 excerpt at first difference:**

```
20share%20breast%20cancer%20records%20for%20a%20treatment%20plan%20in%20India.)

## Related reading

For deeper decision support on pathways that often sit beside this page:

- [Breast cancer surgery 
```

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 2. `prostate-cancer-treatment-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "radical-prostatectomy-in-india", "radical-nephrectomy-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "dendritic-cell-therapy-in-india", "molecular-targeted-therapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india"]`
  - **R2 (production):** `["radical-prostatectomy-in-india", "radical-nephrectomy-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"]`
  - **Git-only slugs:** `["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "cyberknife-robotic-radiosurgery-in-india", "dendritic-cell-therapy-in-india"]`
  - **R2-only slugs:** `["chemotherapy-in-india"]`

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 3. `colon-cancer-treatment-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["hipec-surgery-in-india", "pancreatic-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india"]`
  - **R2 (production):** `["hipec-surgery-in-india", "intraperitoneal-chemotherapy-in-india", "pancreatic-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india", "dendritic-cell-therapy-in-india"]`
  - **Git-only slugs:** `["breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india"]`
  - **R2-only slugs:** `[]`

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 4. `pancreatic-cancer-treatment-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["whipple-surgery-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india"]`
  - **R2 (production):** `["whipple-surgery-in-india", "bile-duct-cancer-surgery-in-india", "colon-cancer-treatment-in-india", "hipec-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "chemotherapy-in-india"]`
  - **Git-only slugs:** `["breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "molecular-targeted-therapy-in-india"]`
  - **R2-only slugs:** `["hipec-surgery-in-india", "chemotherapy-in-india"]`

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 5. `whipple-surgery-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india"]`
  - **R2 (production):** `["pancreatic-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "colon-cancer-treatment-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india", "chemotherapy-in-india"]`
  - **Git-only slugs:** `["breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india"]`
  - **R2-only slugs:** `["chemotherapy-in-india"]`

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 6. `hipec-surgery-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "breast-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "intraperitoneal-chemotherapy-in-india"]`
  - **R2 (production):** `["colon-cancer-treatment-in-india", "ovarian-cancer-treatment-in-india", "intraperitoneal-chemotherapy-in-india", "chemotherapy-in-india"]`
  - **Git-only slugs:** `["cervical-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "breast-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india"]`
  - **R2-only slugs:** `["chemotherapy-in-india"]`

- **Field:** `translations.en.editorialBody`
  - **Git length:** 44292
  - **R2 length:** 45314
  - **Git excerpt at first difference:**

```
and HIPEC over simple debulking surgery for resectable pseudomyxoma peritonei.

### 2. Peritoneal Mesothelioma

Peritoneal mesothelioma is a rare cancer arising from the peritoneum.

For carefully sel
```

  - **R2 excerpt at first difference:**

```
and HIPEC over simple debulking surgery for resectable pseudomyxoma peritonei.

A dedicated patient guide covering symptoms, diagnosis, PCI, recovery and India planning ranges is published as [Pseudom
```

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 7. `coronary-angioplasty-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["pacemaker-implantation-in-india", "tavr-in-india", "cabg-surgery-in-india", "heart-valve-replacement-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "heart-bypass-surgery-cost-in-india"]`
  - **R2 (production):** `["cabg-surgery-in-india", "heart-valve-replacement-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "heart-bypass-surgery-cost-in-india"]`
  - **Git-only slugs:** `["tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india"]`
  - **R2-only slugs:** `["icd-device-implantation-in-india"]`

- **Field:** `translations.en.editorialBody`
  - **Git length:** 31249
  - **R2 length:** 31596
  - **Git excerpt at first difference:**

```
onary-Artery-Bypass-Grafting) — neighbouring surgical revascularization sheet.

**Last reviewed against the cited sources: September 2026.**

## Medical Disclaimer

This page is intended for general e
```

  - **R2 excerpt at first difference:**

```
onary-Artery-Bypass-Grafting) — neighbouring surgical revascularization sheet.

## Related reading

- [Angioplasty cost in India](/blogs/angioplasty-cost-in-india)
- [Angioplasty vs bypass surgery in 
```

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 8. `cabg-surgery-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["coronary-angioplasty-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "aortic-balloon-valvuloplasty-in-india", "heart-valve-replacement-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india", "tricuspid-valve-repair-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]`
  - **R2 (production):** `["coronary-angioplasty-in-india", "heart-valve-replacement-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "aortic-balloon-valvuloplasty-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "aortic-dissection-repair-in-india", "heart-bypass-surgery-cost-in-india"]`
  - **Git-only slugs:** `["tricuspid-valve-replacement-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "tricuspid-valve-repair-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]`
  - **R2-only slugs:** `[]`

- **Field:** `translations.en.editorialBody`
  - **Git length:** 48431
  - **R2 length:** 48900
  - **Git excerpt at first difference:**

```
ividual patient's angiography, heart function, surgical risk and overall health.
```

  - **R2 excerpt at first difference:**

```
ividual patient's angiography, heart function, surgical risk and overall health.

## Related reading

- [Angioplasty vs bypass surgery in India](/blogs/angioplasty-vs-bypass-surgery-in-india)
- [Heart
```

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 9. `heart-valve-replacement-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["tavr-in-india", "cabg-surgery-in-india", "aortic-balloon-valvuloplasty-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "coronary-angioplasty-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india", "tricuspid-valve-repair-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]`
  - **R2 (production):** `["tavr-in-india", "cabg-surgery-in-india", "coronary-angioplasty-in-india", "aortic-balloon-valvuloplasty-in-india", "mitral-valve-replacement-surgery-in-india", "tricuspid-valve-replacement-in-india", "tricuspid-valve-repair-in-india", "bentall-procedure-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india"]`
  - **Git-only slugs:** `["aortic-dissection-repair-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]`
  - **R2-only slugs:** `[]`

- **Field:** `translations.en.editorialBody`
  - **Git length:** 46125
  - **R2 length:** 46462
  - **Git excerpt at first difference:**

```
 patient's echocardiography, imaging, medical history and overall surgical risk.
```

  - **R2 excerpt at first difference:**

```
 patient's echocardiography, imaging, medical history and overall surgical risk.

## Related reading

- [Heart valve replacement cost in India](/blogs/heart-valve-replacement-cost-in-india)
- [Questio
```

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 10. `intraperitoneal-chemotherapy-in-india`

- **Field:** `relatedTreatmentSlugs`
  - **Git (current main):** `["hipec-surgery-in-india", "ovarian-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "adjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"]`
  - **R2 (production):** `["hipec-surgery-in-india", "ovarian-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india"]`
  - **Git-only slugs:** `["adjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"]`
  - **R2-only slugs:** `[]`

- **Field:** `translations.en.editorialBody`
  - **Git length:** 40119
  - **R2 length:** 40459
  - **Git excerpt at first difference:**

```
eductive-Surgery-with-HIPEC) is **$18,000–$40,000**, typically **10–21 nights**.

| Feature | IP chemotherapy | HIPEC |
|---|---|---|
| Full name | Intraperitoneal chemotherapy | Hyperthermic intraper
```

  - **R2 excerpt at first difference:**

```
eductive-Surgery-with-HIPEC) is **$18,000–$40,000**, typically **10–21 nights**. For how HIPEC differs from bloodstream chemotherapy, see [HIPEC vs Conventional Chemotherapy](/blogs/hipec-vs-conventio
```

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

### 11. `chemotherapy-in-india`

- **Field:** `translations.en.editorialBody`
  - **Git length:** 34453
  - **R2 length:** 35053
  - **Git excerpt at first difference:**

```
ative lists sit on [HIPEC surgery in India](/treatments/hipec-surgery-in-india).

[Ask which route is planned for your regimen](/consult?treatment=chemotherapy-in-india)

## What is a chemotherapy cyc
```

  - **R2 excerpt at first difference:**

```
ative lists sit on [HIPEC surgery in India](/treatments/hipec-surgery-in-india). A patient-facing comparison of heated intraperitoneal therapy versus systemic treatment is published as [HIPEC vs Conve
```

Owner decision: keep Git / adopt R2 / merge manually — **pending**.

