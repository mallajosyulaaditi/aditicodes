/**
 * RESEARCH — the DFU case study. Only facts from the brief and resume.
 * No results, accuracy, validation or publications are claimed.
 * Add publications to `publications` when they exist.
 */

export const research = {
  title: "Multimodal AI for Diabetic Foot Ulcer Assessment",
  status: "In progress · 2026 – present",
  standfirst:
    "A multi-task deep learning framework that assesses diabetic foot ulcer images for pathology and clinical severity at the same time, designed so that its reasoning can be inspected.",

  motivation: [
    "Diabetic foot ulcers are assessed along more than one axis. Clinicians ask what is happening in the wound (infection, ischaemia, both or neither) and how severe it is, often graded on the Wagner scale.",
    "Most models answer one of these questions on one dataset. Public DFU datasets also use different label systems, which makes it hard to learn from all of them together.",
    "A model meant to support clinical judgement also has to show its work. Interpretability is part of the design, not an afterthought.",
  ],

  question:
    "Can one shared visual representation, aligned across datasets with different label systems, support both pathology classification and severity grading, while staying interpretable?",

  methodology: [
    {
      title: "Literature review",
      body: "Surveyed the DFU classification literature and formulated a focused research question. Studied CNN and transformer architectures independently to drive the design.",
    },
    {
      title: "Hybrid backbone",
      body: "EfficientNetV2-S captures local texture; Swin Transformer (Tiny) captures longer-range structure. Their features form a shared 2560-dimensional embedding.",
    },
    {
      title: "Multi-task heads",
      body: "Task-specific classification heads read the shared embedding: one for pathology (None, Infection, Ischaemia, Both; DFUC2021) and one for Wagner grades 0–4.",
    },
    {
      title: "Cross-dataset alignment",
      body: "Proposing representation alignment so that heterogeneous datasets with different label systems contribute to a common feature space, extending the DFU-SIAM approach (IEEE Access, 2023).",
    },
    {
      title: "Multimodal & explainable extensions",
      body: "Exploring clinical and tabular risk factors alongside RGB images, Grad-CAM and SHAP for explanations, and MedSAM for wound segmentation.",
    },
  ],

  explainability: [
    {
      name: "Grad-CAM",
      kind: "Visual attribution",
      body: "Highlights the image regions that most influenced a prediction, so a clinician can check whether the model is looking at the wound or at background.",
    },
    {
      name: "SHAP",
      kind: "Feature attribution",
      body: "Estimates how much each input feature, such as a clinical risk factor, pushed a prediction up or down.",
    },
    {
      name: "MedSAM",
      kind: "Segmentation",
      body: "A medical adaptation of Segment Anything. Explored for isolating the wound region before or alongside classification.",
    },
  ],

  concepts: [
    "EfficientNetV2-S",
    "Swin Transformer (Tiny)",
    "Multi-task learning",
    "Representation learning",
    "Transfer learning",
    "Wagner grading",
    "DFUC2021",
    "Grad-CAM",
    "SHAP",
    "MedSAM",
    "Clinical risk modelling",
  ],

  // Honest status. Edit as the project progresses.
  stage: [
    { label: "Literature review", state: "done" as const },
    { label: "Architecture design", state: "done" as const },
    { label: "Implementation & experiments", state: "active" as const },
    { label: "Evaluation", state: "upcoming" as const },
    { label: "Write-up", state: "upcoming" as const },
  ],

  // Add entries when they exist, e.g.:
  // { title: "…", venue: "…", year: "2027", href: "https://…", kind: "Preprint" }
  publications: [] as { title: string; venue: string; year: string; href: string | null; kind: string }[],

  references: [
    { label: "DFU-SIAM", detail: "IEEE Access, 2023. The cross-dataset approach this work extends." },
    { label: "DFUC2021", detail: "Diabetic Foot Ulcer Grand Challenge 2021 dataset: pathology labels." },
  ],
};
