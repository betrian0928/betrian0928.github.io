window.SITE = {
  updated: "2026-12",

  profile: {
    name: "Qingyu Wang",
    title: "PhD Student · University of Tsukuba · Computer Vision",
    status: "Seeking a research internship",
    tagline:
      "My PhD research focuses on event-based vision. I use the brightness changes recorded by event cameras to estimate human pose and recognize actions. My other main research area is RAW object detection, the subject of my first-author paper accepted at WACV 2027.",
    email: "wang.qingyu@image.iit.tsukuba.ac.jp",
    resume: "",
    facts: [
      { label: "Location", value: "Tsukuba, Japan" },
      { label: "Research interests", value: "Event cameras · RAW object detection · Image restoration" },
      { label: "Expected graduation", value: "March 2028" },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/betrian0928" },
      { label: "ORCID", url: "https://orcid.org/0009-0005-7081-0484" },
      { label: "Google Scholar", url: "" },
    ],
  },

  about: [
    "Does a more complex camera processing pipeline improve object detection? In our WACV 2027 paper, we held ten image processing operators fixed and varied only how we combined their outputs. We paired each learnable image signal processing (ISP) method with Faster R-CNN. On four of five RAW datasets, a simple dense mixture ranked first or tied for first in mean average precision (mAP).",
    "Event cameras record only changes in brightness. How can we tell what someone is doing from these sparse signals? In EventAction, we first estimate the positions of a person’s joints, then recognize the action from how those joints move. To simplify data collection, we also built EVpocket, which lets a single phone record synchronized event streams, video, and inertial data.",
    "I have worked on object detection and image restoration algorithms since my master’s studies at Nanjing University of Aeronautics and Astronautics. I studied how to remove noise while preserving the edges of small objects. For my thesis, I tested these methods on industrial X-ray images of welds.",
    "I’m looking for a research internship. I expect to complete my PhD in March 2028 and plan to continue working on computer vision research and algorithm development.",
  ],

  works: [
    {
      id: "isp-aggregation",
      type: "research",
      title: "Does RAW object detection need complex ISP aggregation?",
      period: "WACV 2027 · Accepted",
      role: "First author · In collaboration with NEC",
      summary:
        "We compared image signal processing (ISP) strategies on five RAW datasets. The outputs of ten ISP operators were highly correlated. A simple weighted mixture achieved strong detection accuracy when it preserved the image structure shared across those outputs.",
      tags: ["RAW images", "Learnable ISP", "Object detection", "Faster R-CNN"],
      cover: "",
      links: [],
      sections: [
        {
          heading: "Research question",
          text: "Conventional camera pipelines are tuned for human vision. To optimize images for object detectors, researchers have developed learnable ISP pipelines that operate directly on RAW data. Recent methods use increasingly complex mechanisms to select and combine operators, yet simpler approaches often achieve similar results. How much does the complexity of aggregation affect detection accuracy?",
        },
        {
          heading: "Approach",
          list: [
            "We compared sparse and dense aggregation while keeping the operator set and parameter generator fixed.",
            "We evaluated both approaches on five RAW object detection datasets with two detector families.",
            "We introduced a simple dense mixture that computes a convex combination of operator outputs at each pixel and color channel, without a separate fusion module.",
            "We analyzed correlations and gradients across the outputs of all ten operators.",
          ],
        },
        {
          heading: "Results",
          list: [
            "Differences in mAP across aggregation strategies were small.",
            "With Faster R-CNN, the simple dense mixture ranked first or tied for first among the learnable ISP methods on four of five datasets.",
            "The ten operator outputs were highly correlated. Their correlation matrix had an effective rank of just 1.16–1.44 out of a possible 10.",
            "In a broader comparison, six strategies on LOD-Dark fell within 0.9 mAP points of one another, and five on PASCALRAW fell within 1.0 point.",
            "Forcing the operator outputs to diverge reduced detection accuracy, with the largest drop in mAP75.",
          ],
        },
        {
          heading: "Conclusion",
          text: "For ISP pipelines with parallel banks of operators, increasing aggregation complexity offered little benefit. Preserving the image structure shared across ISP transformations mattered more. The paper was accepted at WACV 2027.",
        },
      ],
    },
    {
      id: "evpocket",
      type: "project",
      title: "EVpocket connects an event camera directly to a smartphone",
      period: "2026 · ACCV 2026 Workshop",
      role: "First author · Open-source project",
      summary:
        "We built an open-source Android platform that controls an IMX636 event camera over USB while recording events, phone video, and inertial data. When we profiled a graph-based detector on the phone, we found that more than half of the inference time was spent outside GPU execution.",
      tags: ["Event cameras", "Android", "On-device inference", "Multimodal capture", "Open source"],
      cover: "",
      links: [{ label: "Code", url: "https://github.com/betrian0928/EVpocket" }],
      sections: [
        {
          heading: "Motivation",
          text: "Recording event camera data typically requires a computer to control the sensor, preview the stream, and store the data. Carrying a computer makes fieldwork cumbersome for mobile sensing and embodied AI research.",
        },
        {
          heading: "What we built",
          list: [
            "The phone acts as a USB host and controls the IMX636 event camera directly.",
            "It records the event stream, phone video, and inertial data simultaneously.",
            "Sensor control, calibration, and playback all run on the phone.",
            "For each recording, we check both the integrity of individual data blocks and the continuity of the sensor timeline.",
          ],
        },
        {
          heading: "On-device inference and multimodal alignment",
          list: [
            "On a consumer smartphone, computational savings alone were a poor predictor of latency for a graph-based RGB–event detector. GPU execution accounted for less than half of the average time per inference call.",
            "The graph grows as activity in the scene increases, so the system needs a predefined limit on the amount of state it stores.",
            "The main costs came from variable-size state, irregular data transfers, and coordination between the host and the accelerator. Pooling also propagates local changes, limiting how much previous computation can be reused.",
            "Controlled experiments on DSEC showed that residual misalignment between RGB images and events hurt fusion performance. A training-free global correction recovered most of the lost accuracy.",
          ],
        },
        {
          heading: "Publication",
          text: "ACCV 2026 Workshop on Advances in Event-based Computer Vision (AECV), Osaka. We released the code and measurement tools as open source.",
        },
      ],
    },
    {
      id: "eventaction",
      type: "research",
      title: "EventAction uses Vision Mamba to recognize actions from event camera data",
      period: "2025 – 2026 · VISAPP 2026",
      role: "First author",
      summary:
        "We designed a two-stage model that estimates human poses from sparse event streams and recognizes actions from the resulting skeleton sequences. EventAction achieved the highest overall recognition accuracy among the four model combinations we tested on CDEHP.",
      tags: ["Event cameras", "Vision Mamba", "Human pose estimation", "Action recognition"],
      cover: "",
      links: [{ label: "Paper", url: "https://doi.org/10.5220/0014489100004084" }],
      sections: [
        {
          heading: "Research question",
          text: "Event cameras offer high temporal resolution, low latency, and a wide dynamic range. These properties make them useful in settings where RGB cameras struggle, such as at night. The challenge is that conventional action recognition methods cannot directly process the sparse brightness changes that event cameras record.",
        },
        {
          heading: "Method",
          list: [
            "In the first stage, EventMambaPose estimates human poses from events. It extends Vision Mamba with a MamLSTM module to capture spatial and temporal dependencies in sparse event streams.",
            "In the second stage, MambaAction recognizes actions from skeleton sequences. It uses positional encoding and inverted 3D convolutions to model relationships across space and time.",
          ],
        },
        {
          heading: "Results",
          list: [
            "At the time of the study, EventMambaPose achieved state-of-the-art results for event-based pose estimation on the public CDEHP and DHP19 datasets.",
            "MambaAction outperformed existing baselines in action recognition accuracy on CDEHP.",
          ],
        },
        {
          heading: "Publication",
          text: "VISAPP 2026, Vol. 2, pp. 477–484. Presented in Marbella, Spain, in March 2026.",
        },
      ],
    },
    {
      id: "xray-weld",
      type: "research",
      title: "Image restoration and small-object detection in my master’s research",
      period: "2021 – 2024",
      role: "Master’s research · Advised by Prof. Haitao Wang",
      summary:
        "I designed a two-stage image restoration network with gated normalization and adapted a YOLO detector to combine low-level texture with high-level semantic features to locate small objects. My master’s thesis applied these methods to defect detection in industrial X-ray images of welds.",
      tags: ["Image restoration", "Object detection", "YOLO", "Industrial inspection", "PyTorch"],
      cover: "",
      links: [{ label: "Journal article", url: "https://doi.org/10.1007/s10044-024-01393-7" }],
      sections: [
        {
          heading: "Background",
          text: "Weld defects directly affect the performance of welded structures. Radiography reveals the type and location of defects, and automated detection is gradually replacing manual inspection of radiographs. Poor image quality and limited detection accuracy still hinder adoption. This research grew out of a project on automated defect recognition in digital radiographs of pressure equipment.",
        },
        {
          heading: "Data",
          list: [
            "After learning how to interpret weld radiographs, I annotated several thousand images to build a dataset covering five defect types and information about the welds themselves.",
            "I investigated the sources and types of noise introduced during imaging.",
            "During my internship at Nanjing Huajian Testing Technology, I collected part of the defect dataset and conducted preliminary tests.",
          ],
        },
        {
          heading: "Image restoration",
          list: [
            "I proposed a two-stage network for image restoration.",
            "I designed a gated instance normalization (GIN) module and incorporated global response normalization (GRN).",
            "Across tests at several noise levels on GDXray and my own dataset, peak signal-to-noise ratio (PSNR) reached 41.46 dB.",
            "This work appeared in Pattern Analysis and Applications in 2025.",
          ],
        },
        {
          heading: "Defect detection",
          list: [
            "I modified a YOLO detector with a feature aggregation module that combines low-level edge and texture cues with high-level semantic information.",
            "I added a multibranch feature extraction module with faster self-attention and a feedforward network.",
            "The detector improved AP by 2.1% and AP50 by 1.5% over the baseline and ran at 417 frames per second.",
            "An earlier version based on a modified RetinaNet appeared in the proceedings of the 2023 Far East Forum on New Technologies in Nondestructive Testing.",
          ],
        },
      ],
    },
    {
      id: "robotic-hand",
      type: "project",
      title: "Coordinated control of a robotic hand with compliant joints and a force-feedback glove",
      period: "May 2022 – Aug 2022",
      role: "Core team member",
      summary:
        "Our team built a robotic hand with multiple degrees of freedom and a mix of rigid and flexible components. Controlled wirelessly through a force-feedback glove, the hand could perform several gestures and grasp everyday objects of different shapes. The project won third prize in the Fourth China Postgraduate Robot Innovation Design Competition.",
      tags: ["Robotics", "Force feedback", "Sensors", "Competition"],
      cover: "",
      links: [],
      sections: [
        {
          heading: "What we built",
          list: [
            "I helped design a biomimetic hand with rigid and flexible components. We integrated force and orientation sensors into the fingers to improve grasp precision and adaptability.",
            "We established a wireless link between the hand and the glove.",
            "We built a wireless force-feedback device into the glove to enable two-way interaction between the glove and the hand.",
          ],
        },
        {
          heading: "Outcome",
          text: "The hand performed several gestures and grasped everyday objects of different shapes. In August 2022, our team won third prize in the Fourth China Postgraduate Robot Innovation Design Competition (Shenhao Cup).",
        },
      ],
    },
    {
      id: "ultrasonic-stress",
      type: "project",
      title: "Measuring residual stress in steel bridge welds using ultrasonic time-of-flight differences",
      period: "Dec 2021 – Dec 2022",
      role: "Core team member",
      summary:
        "We measured residual stress in steel bridge welds using differences in ultrasonic travel time. I designed the test specimens and measurement protocols and studied how the test parameters affected the results.",
      tags: ["Nondestructive testing", "Ultrasound", "Experimental design"],
      cover: "",
      links: [],
      sections: [
        {
          heading: "Experimental design",
          list: [
            "I designed three types of test specimens to reflect the geometry of real welds and potential difficulties in measuring residual stress.",
            "I developed test protocols to examine the effects of transmitter–receiver spacing, low stress levels, and surface roughness.",
            "I compiled the experimental results and wrote the report.",
          ],
        },
      ],
    },
  ],

  publications: [
    {
      title: "Why ISP Aggregation Is Fungible: Structure-Preserving Mixing for RAW Object Detection",
      authors: "Qingyu Wang, Feiyu Ge, Yuka Ogino, Takahiro Toizumi, Atsushi Ito, Masato Tsukada",
      venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV), accepted",
      year: "2027",
      url: "",
    },
    {
      title: "EVpocket: Portable Multimodal Event Capture and On-Phone Processing",
      authors: "Qingyu Wang, Xingzhen Song, Kaihang Zhang, Kaixu Chen, Zihang Xie, Masato Tsukada",
      venue: "ACCV Workshop on Advances in Event-based Computer Vision (AECV)",
      year: "2026",
      url: "",
    },
    {
      title: "EventAction: Vision Mamba-Based Event-Driven Action Recognition",
      authors: "Qingyu Wang, Xingzhen Song, ChungSheng Chang, Feiyu Ge, Eisuke Sato, Masato Tsukada",
      venue: "VISAPP, Vol. 2, pp. 477–484",
      year: "2026",
      url: "https://doi.org/10.5220/0014489100004084",
    },
    {
      title: "Gated normalization unit for image restoration",
      authors: "Qingyu Wang, Haitao Wang, Luyang Zang, Yi Jiang, Xinyao Wang, Qiang Liu, Dehai Huang, Binding Hu",
      venue: "Pattern Analysis and Applications, Vol. 28, Article 16",
      year: "2025",
      url: "https://doi.org/10.1007/s10044-024-01393-7",
    },
    {
      title: "Weld defect detection in X-ray images using an improved RetinaNet (in Chinese)",
      authors: "Qingyu Wang, Haitao Wang, Jiaojia Niu et al.",
      venue: "Proceedings of the Far East Forum on New Technologies in Nondestructive Testing, Tianjin",
      year: "2023",
      url: "",
    },
  ],

  experience: [
    {
      period: "Apr 2025 – Present",
      org: "University of Tsukuba",
      role: "PhD student · Intelligent and Mechanical Interaction Systems",
      desc: "Under the supervision of Prof. Masato Tsukada, I study human pose estimation and action recognition with event cameras, as well as RAW image processing for object detection. My doctoral research is supported by JST SPRING.",
    },
    {
      period: "2021 – 2024",
      org: "Nanjing University of Aeronautics and Astronautics",
      role: "Master’s degree · Electronic Information",
      desc: "I studied object detection and image restoration algorithms under Prof. Haitao Wang. For my thesis, I evaluated image denoising and small-defect detection methods on weld radiographs.",
    },
    {
      period: "Sep 2022 – Dec 2022",
      org: "Nanjing Huajian Testing Technology Co., Ltd.",
      role: "X-ray inspection intern",
      desc: "I studied the principles of radiographic testing and imaging, analyzed experimental data, collected weld defect images, and conducted preliminary tests for automated defect detection.",
    },
    {
      period: "Sep 2017 – Jun 2021",
      org: "Nanjing Institute of Technology",
      role: "Bachelor’s degree · Automation (Numerical Control Technology)",
      desc: "",
    },
  ],

  skills: [
    { group: "Research methods", items: ["Image restoration", "Object detection", "Event-based vision", "Dataset construction and annotation", "Experimental design"] },
    { group: "Programming and tools", items: ["Python", "PyTorch", "TensorFlow", "MATLAB", "LaTeX", "C (basic)"] },
    { group: "Languages", items: ["Chinese (native)", "English (TOEFL 80 / TOEIC 800)", "Japanese (JLPT N2)"] },
    {
      group: "Awards and funding",
      items: [
        "JST SPRING doctoral funding (2025)",
        "Third prize, China Postgraduate Robot Innovation Design Competition (2022)",
        "Keyuan Scholarship, Nanjing Institute of Technology (2020)",
        "Third prize, China Undergraduate Mathematical Contest in Modeling, Chinese Society for Electrical Engineering Cup (2019)",
      ],
    },
  ],
};
