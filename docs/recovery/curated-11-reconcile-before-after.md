# Curated treatments: 11-record reconciliation — revised before/after

Branch `cursor/curated-11-reconcile-a1a9`. **No production R2 writes.**

## Owner link rules applied
- Keep seven richer R2 editorial bodies and four unchanged bodies.
- Related links: union of Git + R2 published destinations, then remove:
  - pediatric/congenital cardiac links from adult CABG and heart-valve pages;
  - neurosurgery links (`craniotomy`, `brain-tumor`, `spine-tumor`) from breast and colon pages;
  - breast→spine-tumor (covered by the neurosurgery removal).
- Retain `heart-bypass-surgery-cost-in-india` where already contextually present.

| Slug | Body | Related Git | Related R2 | Related after | Removed this revision |
| --- | --- | ---: | ---: | ---: | --- |
| `breast-cancer-treatment-in-india` | adopt_r2_richer | 24 | 15 | 21 | `["craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india"]` |
| `prostate-cancer-treatment-in-india` | unchanged | 18 | 12 | 19 | `[]` |
| `colon-cancer-treatment-in-india` | unchanged | 22 | 13 | 19 | `["craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india"]` |
| `pancreatic-cancer-treatment-in-india` | unchanged | 17 | 12 | 19 | `[]` |
| `whipple-surgery-in-india` | unchanged | 8 | 7 | 9 | `[]` |
| `hipec-surgery-in-india` | adopt_r2_richer | 8 | 4 | 9 | `[]` |
| `coronary-angioplasty-in-india` | adopt_r2_richer | 7 | 6 | 8 | `[]` |
| `cabg-surgery-in-india` | adopt_r2_richer | 21 | 10 | 13 | `["ventricular-septal-defect-surgery-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]` |
| `heart-valve-replacement-in-india` | adopt_r2_richer | 21 | 10 | 13 | `["ventricular-septal-defect-surgery-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]` |
| `intraperitoneal-chemotherapy-in-india` | adopt_r2_richer | 7 | 4 | 7 | `[]` |
| `chemotherapy-in-india` | adopt_r2_richer | 19 | 19 | 19 | `[]` |

## Per-record relatedTreatmentSlugs

### `breast-cancer-treatment-in-india`

- **Body:** adopt_r2_richer (Git 32006 → After 32562; equals R2: True)
- **Git related:** `["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "breast-reconstruction-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "dendritic-cell-therapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india"]`
- **R2 related:** `["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "breast-reconstruction-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "brachytherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india", "dendritic-cell-therapy-in-india", "molecular-targeted-therapy-in-india"]`
- **After related:** `["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "breast-reconstruction-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "brachytherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india", "dendritic-cell-therapy-in-india", "molecular-targeted-therapy-in-india", "pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india"]`
- **Removed per owner clinical filter:** `["craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india"]`

### `prostate-cancer-treatment-in-india`

- **Body:** unchanged (Git 54301 → After 54301; equals R2: True)
- **Git related:** `["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "radical-prostatectomy-in-india", "radical-nephrectomy-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "dendritic-cell-therapy-in-india", "molecular-targeted-therapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india"]`
- **R2 related:** `["radical-prostatectomy-in-india", "radical-nephrectomy-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"]`
- **After related:** `["radical-prostatectomy-in-india", "radical-nephrectomy-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "proton-beam-therapy-in-india", "brachytherapy-in-india", "hormone-therapy-in-india", "targeted-therapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india", "pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "cyberknife-robotic-radiosurgery-in-india", "dendritic-cell-therapy-in-india"]`

### `colon-cancer-treatment-in-india`

- **Body:** unchanged (Git 54703 → After 54703; equals R2: True)
- **Git related:** `["hipec-surgery-in-india", "pancreatic-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india"]`
- **R2 related:** `["hipec-surgery-in-india", "intraperitoneal-chemotherapy-in-india", "pancreatic-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india", "dendritic-cell-therapy-in-india"]`
- **After related:** `["hipec-surgery-in-india", "intraperitoneal-chemotherapy-in-india", "pancreatic-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "external-beam-radiotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "immunotherapy-in-india", "chemotherapy-in-india", "dendritic-cell-therapy-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india"]`
- **Removed per owner clinical filter:** `["craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india"]`

### `pancreatic-cancer-treatment-in-india`

- **Body:** unchanged (Git 54695 → After 54695; equals R2: True)
- **Git related:** `["whipple-surgery-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india"]`
- **R2 related:** `["whipple-surgery-in-india", "bile-duct-cancer-surgery-in-india", "colon-cancer-treatment-in-india", "hipec-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "chemotherapy-in-india"]`
- **After related:** `["whipple-surgery-in-india", "bile-duct-cancer-surgery-in-india", "colon-cancer-treatment-in-india", "hipec-surgery-in-india", "intensity-modulated-radiation-therapy-in-india", "image-guided-radiation-therapy-in-india", "stereotactic-body-radiation-therapy-sbrt-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india", "targeted-therapy-in-india", "chemotherapy-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "cyberknife-robotic-radiosurgery-in-india", "proton-beam-therapy-in-india", "dendritic-cell-therapy-in-india", "intraperitoneal-chemotherapy-in-india", "molecular-targeted-therapy-in-india"]`

### `whipple-surgery-in-india`

- **Body:** unchanged (Git 54733 → After 54733; equals R2: True)
- **Git related:** `["pancreatic-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india"]`
- **R2 related:** `["pancreatic-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "colon-cancer-treatment-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india", "chemotherapy-in-india"]`
- **After related:** `["pancreatic-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "colon-cancer-treatment-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "precision-oncology-in-india", "chemotherapy-in-india", "breast-cancer-treatment-in-india", "prostate-cancer-treatment-in-india"]`

### `hipec-surgery-in-india`

- **Body:** adopt_r2_richer (Git 44292 → After 45314; equals R2: True)
- **Git related:** `["ovarian-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "breast-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india", "intraperitoneal-chemotherapy-in-india"]`
- **R2 related:** `["colon-cancer-treatment-in-india", "ovarian-cancer-treatment-in-india", "intraperitoneal-chemotherapy-in-india", "chemotherapy-in-india"]`
- **After related:** `["colon-cancer-treatment-in-india", "ovarian-cancer-treatment-in-india", "intraperitoneal-chemotherapy-in-india", "chemotherapy-in-india", "cervical-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "breast-cancer-treatment-in-india", "bile-duct-cancer-surgery-in-india"]`

### `coronary-angioplasty-in-india`

- **Body:** adopt_r2_richer (Git 31249 → After 31596; equals R2: True)
- **Git related:** `["pacemaker-implantation-in-india", "tavr-in-india", "cabg-surgery-in-india", "heart-valve-replacement-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "heart-bypass-surgery-cost-in-india"]`
- **R2 related:** `["cabg-surgery-in-india", "heart-valve-replacement-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "heart-bypass-surgery-cost-in-india"]`
- **After related:** `["cabg-surgery-in-india", "heart-valve-replacement-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "heart-bypass-surgery-cost-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india"]`

### `cabg-surgery-in-india`

- **Body:** adopt_r2_richer (Git 48431 → After 48900; equals R2: True)
- **Git related:** `["coronary-angioplasty-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "aortic-balloon-valvuloplasty-in-india", "heart-valve-replacement-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india", "tricuspid-valve-repair-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]`
- **R2 related:** `["coronary-angioplasty-in-india", "heart-valve-replacement-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "aortic-balloon-valvuloplasty-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "aortic-dissection-repair-in-india", "heart-bypass-surgery-cost-in-india"]`
- **After related:** `["coronary-angioplasty-in-india", "heart-valve-replacement-in-india", "tavr-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "aortic-balloon-valvuloplasty-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "aortic-dissection-repair-in-india", "heart-bypass-surgery-cost-in-india", "tricuspid-valve-replacement-in-india", "lvad-implantation-in-india", "tricuspid-valve-repair-in-india"]`
- **Removed per owner clinical filter:** `["ventricular-septal-defect-surgery-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]`

### `heart-valve-replacement-in-india`

- **Body:** adopt_r2_richer (Git 46125 → After 46462; equals R2: True)
- **Git related:** `["tavr-in-india", "cabg-surgery-in-india", "aortic-balloon-valvuloplasty-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "coronary-angioplasty-in-india", "tricuspid-valve-replacement-in-india", "aortic-dissection-repair-in-india", "ventricular-septal-defect-surgery-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india", "tricuspid-valve-repair-in-india", "mitral-valve-replacement-surgery-in-india", "bentall-procedure-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]`
- **R2 related:** `["tavr-in-india", "cabg-surgery-in-india", "coronary-angioplasty-in-india", "aortic-balloon-valvuloplasty-in-india", "mitral-valve-replacement-surgery-in-india", "tricuspid-valve-replacement-in-india", "tricuspid-valve-repair-in-india", "bentall-procedure-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india"]`
- **After related:** `["tavr-in-india", "cabg-surgery-in-india", "coronary-angioplasty-in-india", "aortic-balloon-valvuloplasty-in-india", "mitral-valve-replacement-surgery-in-india", "tricuspid-valve-replacement-in-india", "tricuspid-valve-repair-in-india", "bentall-procedure-in-india", "pacemaker-implantation-in-india", "icd-device-implantation-in-india", "aortic-dissection-repair-in-india", "lvad-implantation-in-india", "heart-bypass-surgery-cost-in-india"]`
- **Removed per owner clinical filter:** `["ventricular-septal-defect-surgery-in-india", "coarctation-repair-surgery-in-india", "pda-closure-surgery-in-india", "arterial-switch-operation-in-india", "fontan-procedure-surgery-in-india", "glenn-procedure-surgery-in-india", "tof-repair-surgery-in-india", "asd-closure-surgery-in-india"]`

### `intraperitoneal-chemotherapy-in-india`

- **Body:** adopt_r2_richer (Git 40119 → After 40459; equals R2: True)
- **Git related:** `["hipec-surgery-in-india", "ovarian-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "adjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"]`
- **R2 related:** `["hipec-surgery-in-india", "ovarian-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india"]`
- **After related:** `["hipec-surgery-in-india", "ovarian-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "adjuvant-chemotherapy-in-india", "molecular-targeted-therapy-in-india", "chemotherapy-in-india"]`

### `chemotherapy-in-india`

- **Body:** adopt_r2_richer (Git 34453 → After 35053; equals R2: True)
- **Git related:** `["breast-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "ovarian-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "leukemia-treatment-in-india", "lymphoma-treatment-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "intrathecal-chemotherapy-in-india", "intraperitoneal-chemotherapy-in-india", "hipec-surgery-in-india", "immunotherapy-in-india", "targeted-therapy-in-india", "hormone-therapy-in-india", "precision-oncology-in-india", "external-beam-radiotherapy-in-india"]`
- **R2 related:** `["breast-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "ovarian-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "leukemia-treatment-in-india", "lymphoma-treatment-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "intrathecal-chemotherapy-in-india", "intraperitoneal-chemotherapy-in-india", "hipec-surgery-in-india", "immunotherapy-in-india", "targeted-therapy-in-india", "hormone-therapy-in-india", "precision-oncology-in-india", "external-beam-radiotherapy-in-india"]`
- **After related:** `["breast-cancer-treatment-in-india", "colon-cancer-treatment-in-india", "cervical-cancer-treatment-in-india", "ovarian-cancer-treatment-in-india", "prostate-cancer-treatment-in-india", "pancreatic-cancer-treatment-in-india", "whipple-surgery-in-india", "leukemia-treatment-in-india", "lymphoma-treatment-in-india", "adjuvant-chemotherapy-in-india", "neoadjuvant-chemotherapy-in-india", "intrathecal-chemotherapy-in-india", "intraperitoneal-chemotherapy-in-india", "hipec-surgery-in-india", "immunotherapy-in-india", "targeted-therapy-in-india", "hormone-therapy-in-india", "precision-oncology-in-india", "external-beam-radiotherapy-in-india"]`

