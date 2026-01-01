
import { BiologyModule } from './types';

export const BIOLOGY_MODULES: BiologyModule[] = [
  {
    id: 1,
    title: "Foundations of Biology",
    description: "Explore biological terminology, the history of key discoveries, and the fundamentals of life sciences.",
    sections: [
      {
        title: "Biological Terminology",
        content: "Biology is the natural science that studies life and living organisms, including their physical structure, chemical processes, molecular interactions, physiological mechanisms, development, and evolution. Understanding the root words is key to mastering the field.",
        questions: [
          { id: 101, text: "The term biology means:", options: ["Study of earth", "Study of plants", "Study of life", "Study of matter"], correctAnswer: 2 },
          { id: 102, text: "The branch of biology that deals with the study of animals is called:", options: ["Botany", "Zoology", "Anatomy", "Microbiology"], correctAnswer: 1 },
          { id: 103, text: "The scientific study of plants is known as:", options: ["Zoology", "Ecology", "Botany", "Pathology"], correctAnswer: 2 },
          { id: 104, text: "The study of microorganisms such as bacteria and fungi is:", options: ["Anatomy", "Physiology", "Microbiology", "Cytology"], correctAnswer: 2 },
          { id: 105, text: "The study of tissues is called:", options: ["Histology", "Embryology", "Ecology", "Genetics"], correctAnswer: 0 },
          { id: 106, text: "The study of heredity and variation in organisms is:", options: ["Ecology", "Genetics", "Anatomy", "Physiology"], correctAnswer: 1 },
          { id: 107, text: "The study of how living things interact with their environment is:", options: ["Genetics", "Ecology", "Pathology", "Botany"], correctAnswer: 1 },
          { id: 108, text: "The branch of biology dealing with the structure of organisms is:", options: ["Physiology", "Anatomy", "Biochemistry", "Cytology"], correctAnswer: 1 },
          { id: 109, text: "The study of cells is called:", options: ["Cytology", "Histology", "Ecology", "Pathology"], correctAnswer: 0 },
          { id: 110, text: "Pathology is the study of:", options: ["Cells", "Tissues", "Diseases", "Inheritance"], correctAnswer: 2 },
          { id: 111, text: "Who is known as the 'Father of Biology'?", options: ["Darwin", "Mendel", "Aristotle", "Hooke"], correctAnswer: 2 },
          { id: 112, text: "The scientist who discovered the cell in 1665 was:", options: ["Robert Hooke", "Anton van Leeuwenhoek", "Louis Pasteur", "Charles Darwin"], correctAnswer: 0 },
          { id: 113, text: "The 'Father of Microbiology' is:", options: ["Gregor Mendel", "Louis Pasteur", "Aristotle", "Linnaeus"], correctAnswer: 1 },
          { id: 114, text: "Anton van Leeuwenhoek is remembered for:", options: ["Discovering blood circulation", "First observing microorganisms", "Classification of organisms", "Invention of vaccines"], correctAnswer: 1 },
          { id: 115, text: "The father of taxonomy (classification) is:", options: ["Charles Darwin", "Gregor Mendel", "Carl Linnaeus", "Robert Koch"], correctAnswer: 2 },
          { id: 116, text: "The father of modern genetics is:", options: ["Charles Darwin", "Gregor Mendel", "Watson", "Aristotle"], correctAnswer: 1 },
          { id: 117, text: "Charles Darwin is best known for:", options: ["Germ theory", "Theory of evolution by natural selection", "Laws of inheritance", "Classification of species"], correctAnswer: 1 },
          { id: 118, text: "The scientist who disproved spontaneous generation was:", options: ["Mendel", "Darwin", "Pasteur", "Hooke"], correctAnswer: 2 },
          { id: 119, text: "Robert Koch is famous for:", options: ["Discovering penicillin", "Establishing postulates for microbes causing disease", "Discovering the cell", "Evolution theory"], correctAnswer: 1 },
          { id: 120, text: "The double-helix structure of DNA was discovered by:", options: ["Watson and Crick", "Darwin", "Pasteur", "Mendel"], correctAnswer: 0 }
        ]
      },
      {
        title: "Introduction to Biology",
        content: "Living organisms are distinguished from non-living matter by several key characteristics: growth, reproduction, metabolism, and response to stimuli.",
        questions: [
          { id: 121, text: "Which of the following is NOT a characteristic of living things?", options: ["Growth", "Reproduction", "Movement", "Evaporation"], correctAnswer: 3 },
          { id: 122, text: "Biology helps in the development of:", options: ["Technology", "Medicine", "Agriculture", "All of the above"], correctAnswer: 3 },
          { id: 123, text: "The basic unit of life is:", options: ["Organ", "Cell", "Atom", "Tissue"], correctAnswer: 1 },
          { id: 124, text: "Which of the following best describes physiology?", options: ["Study of structure", "Study of function", "Study of heredity", "Study of fossils"], correctAnswer: 1 },
          { id: 125, text: "The science that deals with naming and classifying organisms is:", options: ["Taxonomy", "Ecology", "Cytology", "Biochemistry"], correctAnswer: 0 },
          { id: 126, text: "Biology is considered a branch of:", options: ["Social sciences", "Physical sciences", "Natural sciences", "Applied sciences"], correctAnswer: 2 },
          { id: 127, text: "Which is the smallest level of biological organization?", options: ["Cell", "Atom", "Tissue", "Organ"], correctAnswer: 1 },
          { id: 128, text: "The scientific name of humans is:", options: ["Homo erectus", "Homo habilis", "Homo sapiens", "Homo neanderthalensis"], correctAnswer: 2 },
          { id: 129, text: "The study of fossils is known as:", options: ["Embryology", "Palaeontology", "Anthropology", "Ecology"], correctAnswer: 1 },
          { id: 130, text: "Biology helps farmers mainly by:", options: ["Understanding heredity of crops", "Controlling pests", "Producing hybrids", "All of the above"], correctAnswer: 3 }
        ]
      },
      {
        title: "Advanced Knowledge Check",
        content: "Deepening your understanding of historical figures and the scientific method.",
        questions: [
          { id: 131, text: "Who coined the term 'cell'?", options: ["Mendel", "Hooke", "Pasteur", "Darwin"], correctAnswer: 1 },
          { id: 132, text: "Who is known as the 'Father of Medicine'?", options: ["Hippocrates", "Aristotle", "Koch", "Linnaeus"], correctAnswer: 0 },
          { id: 133, text: "Biotechnology mainly involves:", options: ["Fossil study", "Use of living systems to develop products", "Classification of organisms", "None of these"], correctAnswer: 1 },
          { id: 134, text: "The science that studies animal behavior is:", options: ["Cytology", "Ethology", "Pathology", "Morphology"], correctAnswer: 1 },
          { id: 135, text: "Morphology is the study of:", options: ["Functions", "Structure and form", "Diseases", "Cells"], correctAnswer: 1 },
          { id: 136, text: "Embryology is the study of:", options: ["Embryos and their development", "Fossils", "Blood", "Microbes"], correctAnswer: 0 },
          { id: 137, text: "The scientist known as the father of immunology is:", options: ["Louis Pasteur", "Edward Jenner", "Robert Koch", "Darwin"], correctAnswer: 1 },
          { id: 138, text: "A hypothesis in biology is:", options: ["Proven fact", "Testable explanation", "Universal law", "Natural phenomenon"], correctAnswer: 1 },
          { id: 139, text: "The main goal of biology is to:", options: ["Develop machines", "Understand life", "Study chemistry", "Study geography"], correctAnswer: 1 },
          { id: 140, text: "Which term describes the sum of all ecosystems on Earth?", options: ["Biosphere", "Atmosphere", "Lithosphere", "Hydrosphere"], correctAnswer: 0 },
          { id: 141, text: "Who discovered penicillin in 1928?", options: ["Pasteur", "Fleming", "Koch", "Jenner"], correctAnswer: 1 },
          { id: 142, text: "The scientist who introduced binomial nomenclature is:", options: ["Linnaeus", "Darwin", "Mendel", "Aristotle"], correctAnswer: 0 },
          { id: 143, text: "The first vaccine developed was against:", options: ["Smallpox", "Rabies", "Tuberculosis", "Polio"], correctAnswer: 0 },
          { id: 144, text: "Which field studies the chemical processes in living organisms?", options: ["Ecology", "Biochemistry", "Anatomy", "Cytology"], correctAnswer: 1 },
          { id: 145, text: "The scientist who introduced the theory of natural selection was:", options: ["Darwin", "Mendel", "Hooke", "Koch"], correctAnswer: 0 },
          { id: 146, text: "Which is NOT a branch of biology?", options: ["Botany", "Zoology", "Astronomy", "Genetics"], correctAnswer: 2 },
          { id: 147, text: "The smallest independently functioning unit of life is:", options: ["Organ", "Cell", "Tissue", "System"], correctAnswer: 1 },
          { id: 148, text: "Which of these is studied under microbiology?", options: ["Amoeba", "Virus", "Bacteria", "All of the above"], correctAnswer: 3 },
          { id: 149, text: "Who is the father of plant anatomy?", options: ["Nehemiah Grew", "Linnaeus", "Mendel", "Darwin"], correctAnswer: 0 },
          { id: 150, text: "Which field of biology is directly related to human health?", options: ["Pathology", "Ecology", "Paleontology", "Taxonomy"], correctAnswer: 0 }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Tools and Characteristics of Life",
    description: "Learn how to use a microscope and understand the core traits that define all living organisms.",
    sections: [
      {
        title: "Microscope: Parts and Functions",
        content: "The compound light microscope is a fundamental tool in biology. It uses lenses to magnify specimens and light to illuminate them.",
        questions: [
          { id: 201, text: "The part of the microscope used to support it when carried is:", options: ["Stage", "Arm", "Base", "Objective"], correctAnswer: 1 },
          { id: 202, text: "The platform on which the slide is placed is called:", options: ["Stage", "Condenser", "Nosepiece", "Diaphragm"], correctAnswer: 0 },
          { id: 203, text: "The function of the diaphragm in a microscope is to:", options: ["Hold the slide", "Adjust light intensity", "Focus the image", "Magnify the object"], correctAnswer: 1 },
          { id: 204, text: "The lenses closest to the specimen are called:", options: ["Eyepiece", "Objective lenses", "Condenser", "Mirror"], correctAnswer: 1 },
          { id: 205, text: "The eyepiece lens usually magnifies by:", options: ["5×", "10×", "20×", "40×"], correctAnswer: 1 },
          { id: 206, text: "The part that rotates and holds the objective lenses is:", options: ["Stage", "Arm", "Nosepiece", "Condenser"], correctAnswer: 2 },
          { id: 207, text: "The total magnification is obtained by:", options: ["Objective ÷ Eyepiece", "Eyepiece × Objective", "Eyepiece + Objective", "Eyepiece ÷ Objective"], correctAnswer: 1 },
          { id: 208, text: "The coarse adjustment knob is mainly used with:", options: ["Low power objective", "High power objective", "Oil immersion", "None of the above"], correctAnswer: 0 },
          { id: 209, text: "The fine adjustment knob is used for:", options: ["Initial focusing", "Final sharp focusing", "Increasing light", "Holding slides"], correctAnswer: 1 },
          { id: 210, text: "The mirror or light source in a microscope is used for:", options: ["Magnification", "Focusing", "Illumination", "Rotation"], correctAnswer: 2 }
        ]
      },
      {
        title: "Characteristics of Living Things",
        content: "Homeostasis, metabolism, and reproduction are the pillars of biological existence.",
        questions: [
          { id: 211, text: "Which of the following is NOT a characteristic of living things?", options: ["Growth", "Respiration", "Photosynthesis", "Reproduction"], correctAnswer: 2 },
          { id: 212, text: "The ability of organisms to maintain a stable internal environment is:", options: ["Growth", "Homeostasis", "Adaptation", "Metabolism"], correctAnswer: 1 },
          { id: 213, text: "The sum of all chemical reactions in a living organism is:", options: ["Digestion", "Metabolism", "Photosynthesis", "Respiration"], correctAnswer: 1 },
          { id: 214, text: "The process by which organisms produce new individuals is:", options: ["Growth", "Movement", "Reproduction", "Response"], correctAnswer: 2 },
          { id: 215, text: "The ability of an organism to detect and respond to changes in the environment is called:", options: ["Growth", "Stimulus", "Irritability", "Reproduction"], correctAnswer: 2 },
          { id: 216, text: "Which of the following involves movement in plants?", options: ["Germination", "Bending towards light", "Root absorption", "Photosynthesis"], correctAnswer: 1 },
          { id: 217, text: "The increase in size and number of cells is known as:", options: ["Growth", "Metabolism", "Adaptation", "Movement"], correctAnswer: 0 },
          { id: 218, text: "Which characteristic of life ensures survival of species?", options: ["Growth", "Metabolism", "Reproduction", "Homeostasis"], correctAnswer: 2 },
          { id: 219, text: "Sweating during exercise is an example of:", options: ["Growth", "Irritability", "Homeostasis", "Metabolism"], correctAnswer: 2 },
          { id: 220, text: "The exchange of gases in living things is part of:", options: ["Excretion", "Respiration", "Nutrition", "Growth"], correctAnswer: 1 }
        ]
      },
      {
        title: "Competition, Adaptation, and Life Span",
        content: "Organisms adapt or compete for resources. Life is limited, allowing for cycles of continuity.",
        questions: [
          { id: 221, text: "Competition occurs when organisms:", options: ["Live in the same habitat", "Depend on different resources", "Compete for similar resources", "Move to new areas"], correctAnswer: 2 },
          { id: 222, text: "Adaptation can be described as:", options: ["A temporary change", "An inherited characteristic for survival", "A mutation", "A disease resistance mechanism only"], correctAnswer: 1 },
          { id: 223, text: "Which of the following is an example of structural adaptation?", options: ["Sweating", "Long neck of a giraffe", "Migration of birds", "Desert animal drinking water"], correctAnswer: 1 },
          { id: 224, text: "Which is an example of behavioral adaptation?", options: ["Bird migration", "Thick fur in polar bears", "Spines in cactus", "Large ears in elephants"], correctAnswer: 0 },
          { id: 225, text: "Which of these is a physiological adaptation?", options: ["Kangaroo rat excreting concentrated urine", "Webbed feet in ducks", "Camouflage in chameleons", "Bird migration"], correctAnswer: 0 },
          { id: 226, text: "Limited life span means that:", options: ["Organisms live forever", "Organisms die naturally after some years", "All organisms live the same number of years", "Aging does not occur"], correctAnswer: 1 },
          { id: 227, text: "The death of organisms allows:", options: ["Overcrowding", "Continuity of life cycles", "Unlimited growth", "No competition"], correctAnswer: 1 },
          { id: 228, text: "Which of the following best explains competition?", options: ["Two species eating different food", "Two organisms depending on the same limited resource", "Animals living in harmony", "Growth of plants in an empty desert"], correctAnswer: 1 },
          { id: 229, text: "Adaptation helps organisms mainly to:", options: ["Reproduce faster", "Survive in their environment", "Grow bigger", "Compete with humans"], correctAnswer: 1 },
          { id: 230, text: "The natural limit of life in humans is about:", options: ["50 years", "80–120 years", "20 years", "200 years"], correctAnswer: 1 }
        ]
      },
      {
        title: "Comprehensive Check",
        content: "Reviewing tools and traits.",
        questions: [
          { id: 231, text: "Which part of the microscope regulates the amount of light?", options: ["Condenser", "Mirror", "Diaphragm", "Stage"], correctAnswer: 2 },
          { id: 232, text: "A microscope with 10× eyepiece and 40× objective has a total magnification of:", options: ["50×", "400×", "100×", "4×"], correctAnswer: 1 },
          { id: 233, text: "Which of these is a characteristic of non-living things?", options: ["Growth from inside", "No metabolism", "Reproduction", "Irritability"], correctAnswer: 1 },
          { id: 234, text: "An organism's ability to adjust to temperature changes is an example of:", options: ["Growth", "Homeostasis", "Metabolism", "Evolution"], correctAnswer: 1 },
          { id: 235, text: "The longest-living human cells are:", options: ["Muscle cells", "Brain (neurons)", "Skin cells", "Red blood cells"], correctAnswer: 1 },
          { id: 236, text: "In competition, when one species completely eliminates another, it is called:", options: ["Mutualism", "Competitive exclusion", "Symbiosis", "Commensalism"], correctAnswer: 1 },
          { id: 237, text: "The microscope part that moves the stage up and down rapidly is:", options: ["Coarse adjustment knob", "Fine adjustment knob", "Eyepiece", "Nosepiece"], correctAnswer: 0 },
          { id: 238, text: "Which of the following is NOT an adaptation of desert plants?", options: ["Thick cuticle", "Shallow roots", "Spines instead of leaves", "Large, broad leaves"], correctAnswer: 3 },
          { id: 239, text: "Homeostasis in humans is maintained by which system?", options: ["Skeletal", "Endocrine and nervous", "Digestive", "Muscular"], correctAnswer: 1 },
          { id: 240, text: "Which organism is known to live the longest naturally?", options: ["Tortoise", "Human", "Dog", "Cow"], correctAnswer: 0 },
          { id: 241, text: "Which microscope part brings objects into clear focus under high power?", options: ["Coarse knob", "Fine knob", "Nosepiece", "Stage clips"], correctAnswer: 1 },
          { id: 242, text: "Which adaptation enables camels to survive long without water?", options: ["Large ears", "Fat stored in humps", "Thick fur", "Sharp claws"], correctAnswer: 1 },
          { id: 243, text: "Which characteristic of living things ensures continuation of species?", options: ["Growth", "Reproduction", "Response to stimuli", "Movement"], correctAnswer: 1 },
          { id: 244, text: "What term describes long-term changes in organisms across generations?", options: ["Evolution", "Growth", "Development", "Metabolism"], correctAnswer: 0 },
          { id: 245, text: "Which is NOT a function of the microscope stage clips?", options: ["Hold the slide in place", "Adjust magnification", "Prevent slide from moving", "Secure the specimen"], correctAnswer: 1 },
          { id: 246, text: "In humans, life span is limited because of:", options: ["Unlimited cell division", "Aging and cell death", "No homeostasis", "Rapid adaptation"], correctAnswer: 1 },
          { id: 247, text: "The ability to respond to stimuli is most important for:", options: ["Growth", "Survival", "Aging", "Reproduction"], correctAnswer: 1 },
          { id: 248, text: "Competition between individuals of the same species is called:", options: ["Interspecific competition", "Intraspecific competition", "Symbiosis", "Parasitism"], correctAnswer: 1 },
          { id: 249, text: "The branch of biology concerned with adaptations of organisms is:", options: ["Ecology", "Genetics", "Taxonomy", "Pathology"], correctAnswer: 0 },
          { id: 250, text: "Which of the following characteristics distinguishes living from non-living things?", options: ["Movement from one place to another", "Ability to reproduce and metabolize", "Inability to grow", "No response to stimuli"], correctAnswer: 1 }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Biological Organization",
    description: "From atoms to the biosphere, discover the hierarchical structure of life.",
    sections: [
      {
        title: "Levels of Organization",
        content: "Life is organized into hierarchical levels: Cells form tissues, tissues form organs, organs form systems, and systems form organisms.",
        questions: [
          { id: 301, text: "Which of the following is the simplest level of biological organization?", options: ["Cell", "Atom", "Tissue", "Organ"], correctAnswer: 1 },
          { id: 302, text: "The basic unit of structure and function in living things is:", options: ["Atom", "Tissue", "Cell", "Organ"], correctAnswer: 2 },
          { id: 303, text: "A group of similar cells performing the same function forms:", options: ["Organ", "Tissue", "Organ system", "Population"], correctAnswer: 1 },
          { id: 304, text: "A collection of different tissues working together is called:", options: ["Organ", "Cell", "System", "Organism"], correctAnswer: 0 },
          { id: 305, text: "An organ system is:", options: ["A group of cells with a common function", "A group of tissues with a common function", "A group of organs working together", "A group of organisms living together"], correctAnswer: 2 },
          { id: 306, text: "All the organ systems together form:", options: ["Community", "Organism", "Ecosystem", "Population"], correctAnswer: 1 },
          { id: 307, text: "A group of organisms of the same species living in the same area is:", options: ["Community", "Ecosystem", "Population", "Biosphere"], correctAnswer: 2 },
          { id: 308, text: "Different populations living together in one area form a:", options: ["Biosphere", "Organism", "Community", "Ecosystem"], correctAnswer: 2 },
          { id: 309, text: "The interaction of a community with its physical environment forms:", options: ["Population", "Ecosystem", "Biosphere", "Organism"], correctAnswer: 1 },
          { id: 310, text: "The part of Earth where life exists is:", options: ["Atmosphere", "Biosphere", "Lithosphere", "Hydrosphere"], correctAnswer: 1 }
        ]
      },
      {
        title: "Tissues and Organs",
        content: "Human tissues include epithelial, connective, muscular, and nervous tissues.",
        questions: [
          { id: 311, text: "Which of the following is NOT a type of human tissue?", options: ["Epithelial", "Connective", "Muscular", "Chlorophyll"], correctAnswer: 3 },
          { id: 312, text: "The tissue that covers and protects body surfaces is:", options: ["Connective", "Epithelial", "Nervous", "Muscular"], correctAnswer: 1 },
          { id: 313, text: "Which tissue connects, supports, and binds other tissues?", options: ["Connective", "Muscular", "Nervous", "Epithelial"], correctAnswer: 0 },
          { id: 314, text: "Blood is classified as a:", options: ["Muscular tissue", "Connective tissue", "Epithelial tissue", "Nervous tissue"], correctAnswer: 1 },
          { id: 315, text: "The tissue responsible for movement in the body is:", options: ["Connective", "Nervous", "Muscular", "Epithelial"], correctAnswer: 2 },
          { id: 316, text: "Cardiac muscle is found in:", options: ["Heart", "Stomach", "Intestine", "Bones"], correctAnswer: 0 },
          { id: 317, text: "The tissue that transmits impulses in the body is:", options: ["Muscular", "Nervous", "Connective", "Epithelial"], correctAnswer: 1 },
          { id: 318, text: "Which muscle type is involuntary and non-striated?", options: ["Skeletal", "Cardiac", "Smooth", "Voluntary"], correctAnswer: 2 },
          { id: 319, text: "Which muscle tissue is voluntary and striated?", options: ["Skeletal", "Smooth", "Cardiac", "None of the above"], correctAnswer: 0 },
          { id: 320, text: "Which connective tissue stores fat in the body?", options: ["Bone", "Cartilage", "Adipose", "Ligament"], correctAnswer: 2 }
        ]
      },
      {
        title: "Organs and Systems",
        content: "Understanding major organs like the liver, heart, and skin, and the systems they form.",
        questions: [
          { id: 321, text: "Which of the following is an organ?", options: ["Blood", "Heart", "Epithelium", "Neuron"], correctAnswer: 1 },
          { id: 322, text: "The largest organ in the human body is:", options: ["Heart", "Liver", "Skin", "Brain"], correctAnswer: 2 },
          { id: 323, text: "Which organ is mainly responsible for detoxification of blood?", options: ["Stomach", "Kidney", "Liver", "Pancreas"], correctAnswer: 2 },
          { id: 324, text: "The brain belongs to which organ system?", options: ["Muscular", "Nervous", "Endocrine", "Circulatory"], correctAnswer: 1 },
          { id: 325, text: "The lungs are part of the:", options: ["Circulatory system", "Nervous system", "Respiratory system", "Digestive system"], correctAnswer: 2 },
          { id: 326, text: "Which system is responsible for transporting oxygen and nutrients?", options: ["Nervous system", "Circulatory system", "Digestive system", "Respiratory system"], correctAnswer: 1 },
          { id: 327, text: "The stomach, intestines, and liver are part of:", options: ["Digestive system", "Respiratory system", "Circulatory system", "Endocrine system"], correctAnswer: 0 },
          { id: 328, text: "The kidneys are the main organs of the:", options: ["Urinary system", "Digestive system", "Respiratory system", "Nervous system"], correctAnswer: 0 },
          { id: 329, text: "Which system provides structural support and protection?", options: ["Muscular system", "Skeletal system", "Endocrine system", "Nervous system"], correctAnswer: 1 },
          { id: 330, text: "The pancreas functions as part of both the:", options: ["Circulatory and urinary systems", "Digestive and endocrine systems", "Nervous and muscular systems", "Respiratory and skeletal systems"], correctAnswer: 1 }
        ]
      },
      {
        title: "Comprehensive Check",
        content: "Reviewing hierarchy and tissue types.",
        questions: [
          { id: 331, text: "A tissue is best defined as:", options: ["A group of similar organs", "A group of similar cells", "A group of different systems", "A group of populations"], correctAnswer: 1 },
          { id: 332, text: "Which connective tissue provides flexible support in the ear?", options: ["Bone", "Cartilage", "Ligament", "Adipose"], correctAnswer: 1 },
          { id: 333, text: "Which type of muscle is found in the walls of the digestive tract?", options: ["Skeletal", "Smooth", "Cardiac", "Voluntary"], correctAnswer: 1 },
          { id: 334, text: "Which nervous system organ coordinates all body activities?", options: ["Heart", "Brain", "Kidney", "Lungs"], correctAnswer: 1 },
          { id: 335, text: "The biosphere includes:", options: ["Only land", "Only water", "Only air", "Land, water, and atmosphere where life exists"], correctAnswer: 3 },
          { id: 336, text: "The functional unit of the nervous system is:", options: ["Nephron", "Neuron", "Alveolus", "Axon"], correctAnswer: 1 },
          { id: 337, text: "Which of the following belongs to the endocrine system?", options: ["Heart", "Kidney", "Thyroid gland", "Lungs"], correctAnswer: 2 },
          { id: 338, text: "A group of organs working together is called:", options: ["Tissue", "Organ system", "Population", "Community"], correctAnswer: 1 },
          { id: 339, text: "Which is an example of epithelial tissue?", options: ["Skin lining", "Bone", "Cartilage", "Muscle"], correctAnswer: 0 },
          { id: 340, text: "The liver secretes:", options: ["Insulin", "Bile", "Saliva", "Sweat"], correctAnswer: 1 },
          { id: 341, text: "Which of these levels comes just above the cellular level?", options: ["Atom", "Tissue", "Organ", "System"], correctAnswer: 1 },
          { id: 342, text: "Which human tissue has the fastest rate of cell division?", options: ["Nervous tissue", "Muscle tissue", "Epithelial tissue", "Connective tissue"], correctAnswer: 2 },
          { id: 343, text: "Which of these is NOT a connective tissue?", options: ["Blood", "Cartilage", "Ligament", "Epithelium"], correctAnswer: 3 },
          { id: 344, text: "The organ system responsible for defense against pathogens is:", options: ["Nervous", "Immune", "Circulatory", "Digestive"], correctAnswer: 1 },
          { id: 345, text: "Which organ system helps regulate body temperature and acts as a barrier?", options: ["Integumentary", "Circulatory", "Digestive", "Nervous"], correctAnswer: 0 },
          { id: 346, text: "Which of the following organs belongs to the respiratory system?", options: ["Liver", "Kidney", "Trachea", "Stomach"], correctAnswer: 2 },
          { id: 347, text: "Which tissue transmits information quickly through electrical signals?", options: ["Muscular", "Nervous", "Connective", "Epithelial"], correctAnswer: 1 },
          { id: 348, text: "Which of the following is the correct sequence of organization?", options: ["Tissue → Cell → Organ → Organism", "Atom → Cell → Tissue → Organ", "Organ → Organism → Organ system → Cell", "Population → Community → Cell → Tissue"], correctAnswer: 1 },
          { id: 349, text: "Which connective tissue attaches muscles to bones?", options: ["Ligaments", "Tendons", "Cartilage", "Adipose"], correctAnswer: 1 },
          { id: 350, text: "Which organ filters blood and removes nitrogenous waste?", options: ["Lungs", "Kidney", "Liver", "Heart"], correctAnswer: 1 }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Microbiology and Infection Control",
    description: "Understand the microscopic world of pathogens and the essential protocols for stopping disease spread.",
    sections: [
      {
        title: "Microbiology Fundamentals",
        content: "Microbiology is the study of microorganisms, including bacteria, viruses, fungi, and protozoa.",
        questions: [
          { id: 501, text: "Microbiology is the study of:", options: ["Plants", "Animals", "Microorganisms", "Minerals"], correctAnswer: 2 },
          { id: 502, text: "Who is considered the 'Father of Microbiology'?", options: ["Louis Pasteur", "Anton van Leeuwenhoek", "Robert Koch", "Joseph Lister"], correctAnswer: 0 },
          { id: 503, text: "Which microorganism is a cellular?", options: ["Bacteria", "Virus", "Protozoa", "Fungi"], correctAnswer: 1 },
          { id: 504, text: "Bacteria are classified based on:", options: ["Shape", "Color", "Size", "Weight"], correctAnswer: 0 },
          { id: 505, text: "Which microorganism causes malaria?", options: ["Virus", "Plasmodium", "Fungus", "Bacteria"], correctAnswer: 1 }
        ]
      },
      {
        title: "Infection Control and Transmission",
        content: "Learn standard precautions, transmission routes (airborne, vector-borne), and HAIs.",
        questions: [
          { id: 506, text: "The primary purpose of infection control is:", options: ["To improve digestion", "To prevent disease transmission", "To enhance breathing", "To promote blood flow"], correctAnswer: 1 },
          { id: 507, text: "Hand hygiene is best achieved by:", options: ["Rinsing with water", "Using alcohol-based hand rub", "Wearing gloves only", "Wiping with tissue"], correctAnswer: 1 },
          { id: 508, text: "Which type of infection prevention uses gloves, masks, and gowns?", options: ["Environmental control", "Personal protective equipment (PPE)", "Immunization", "Isolation"], correctAnswer: 1 },
          { id: 509, text: "Standard precautions are applied to:", options: ["Only HIV patients", "All patients", "Surgical patients only", "Children only"], correctAnswer: 1 },
          { id: 510, text: "The most effective way to prevent healthcare-associated infections is:", options: ["Sterilization of air", "Proper hand washing", "Isolation of patients", "Vaccination"], correctAnswer: 1 },
          { id: 511, text: "Malaria is transmitted by:", options: ["Mosquito bite", "Contaminated food", "Inhalation", "Sexual contact"], correctAnswer: 0 },
          { id: 512, text: "HIV is primarily transmitted through:", options: ["Air", "Blood and sexual contact", "Water", "Skin contact"], correctAnswer: 1 },
          { id: 513, text: "Tuberculosis spreads mainly through:", options: ["Mosquito bites", "Airborne droplets", "Water", "Soil"], correctAnswer: 1 },
          { id: 514, text: "Cholera is transmitted by:", options: ["Contaminated water", "Air", "Vectors", "Sexual contact"], correctAnswer: 0 },
          { id: 515, text: "Hepatitis B is transmitted via:", options: ["Food", "Blood and body fluids", "Air", "Soil"], correctAnswer: 1 }
        ]
      },
      {
        title: "HAIs and the Chain of Infection",
        content: "Nosocomial infections are a major risk in healthcare settings. Breaking the chain is vital.",
        questions: [
          { id: 516, text: "A hospital-acquired infection is also called:", options: ["Zoonotic infection", "Nosocomial infection", "Vector-borne infection", "Community infection"], correctAnswer: 1 },
          { id: 517, text: "The most common hospital-acquired infection is:", options: ["Malaria", "Urinary tract infection", "Tuberculosis", "Measles"], correctAnswer: 1 },
          { id: 518, text: "Catheter-associated infections are linked to:", options: ["Digestive system", "Urinary system", "Nervous system", "Endocrine system"], correctAnswer: 1 },
          { id: 519, text: "Which bacteria is commonly associated with HAIs?", options: ["Escherichia coli", "Plasmodium", "Hepatitis virus", "Candida"], correctAnswer: 0 },
          { id: 520, text: "The main reason for HAIs is:", options: ["Proper sanitation", "Poor infection control", "Overuse of PPE", "Excessive vaccination"], correctAnswer: 1 },
          { id: 521, text: "The chain of infection begins with:", options: ["Mode of transmission", "Infectious agent", "Susceptible host", "Portal of entry"], correctAnswer: 1 },
          { id: 522, text: "The reservoir in the chain of infection refers to:", options: ["The organism causing disease", "The place where the pathogen lives", "The host's immune system", "The portal of exit"], correctAnswer: 1 },
          { id: 523, text: "A susceptible host is one that:", options: ["Has strong immunity", "Has weakened defenses", "Is resistant to all pathogens", "Cannot be infected"], correctAnswer: 1 },
          { id: 524, text: "The mode of transmission in the chain of infection refers to:", options: ["How pathogens exit the host", "How pathogens are spread", "Where pathogens live", "The strength of immunity"], correctAnswer: 1 },
          { id: 525, text: "The portal of entry for influenza virus is:", options: ["Digestive system", "Respiratory tract", "Urinary tract", "Skin"], correctAnswer: 1 }
        ]
      },
      {
        title: "Sterilization, Disinfection, and Immunity",
        content: "Using heat (autoclaving), chemicals, and vaccines to control pathogens.",
        questions: [
          { id: 526, text: "The process of destroying all microorganisms including spores is:", options: ["Cleaning", "Sterilization", "Disinfection", "Sanitation"], correctAnswer: 1 },
          { id: 527, text: "The process of destroying most pathogens but not spores is:", options: ["Sterilization", "Disinfection", "Immunization", "Pasteurization"], correctAnswer: 1 },
          { id: 528, text: "The most common method of sterilization in hospitals is:", options: ["Boiling", "Autoclaving", "Freezing", "Washing"], correctAnswer: 1 },
          { id: 529, text: "Alcohol is commonly used for:", options: ["Sterilization", "Disinfection", "Immunization", "Incubation"], correctAnswer: 1 },
          { id: 530, text: "Pasteurization was developed to kill:", options: ["Pathogens in milk", "Mosquitoes", "Fungi in soil", "Viruses in blood"], correctAnswer: 0 },
          { id: 531, text: "Vaccines provide:", options: ["Temporary immunity", "Active immunity", "Passive immunity", "No immunity"], correctAnswer: 1 },
          { id: 532, text: "Antibodies obtained from mother to child through breast milk provide:", options: ["Active immunity", "Passive immunity", "Artificial immunity", "No immunity"], correctAnswer: 1 },
          { id: 533, text: "Herd immunity is achieved when:", options: ["A few people are vaccinated", "A large proportion of the population is vaccinated", "No one is vaccinated", "Only children are vaccinated"], correctAnswer: 1 },
          { id: 534, text: "Which vaccine prevents tuberculosis?", options: ["BCG", "MMR", "Polio", "Tetanus"], correctAnswer: 0 },
          { id: 535, text: "Which type of immunity is produced by vaccines?", options: ["Active artificial immunity", "Passive natural immunity", "Passive artificial immunity", "Innate immunity"], correctAnswer: 0 }
        ]
      },
      {
        title: "Antibiotic Resistance and Challenges",
        content: "Reviewing modern challenges like MRSA and emerging viruses.",
        questions: [
          { id: 536, text: "Antibiotic resistance occurs when:", options: ["Pathogens die after antibiotic use", "Pathogens adapt and survive antibiotics", "Antibiotics become stronger", "Patients develop immunity to drugs"], correctAnswer: 1 },
          { id: 537, text: "Methicillin-resistant Staphylococcus aureus (MRSA) is an example of:", options: ["Viral infection", "Antibiotic-resistant bacteria", "Fungal infection", "Protozoan infection"], correctAnswer: 1 },
          { id: 538, text: "Overuse of antibiotics in humans and animals leads to:", options: ["Stronger immunity", "Drug resistance", "Faster recovery", "Vaccine development"], correctAnswer: 1 },
          { id: 539, text: "Emerging infectious diseases are often linked to:", options: ["Improved sanitation", "Globalization and climate change", "Good nutrition", "Increased immunity"], correctAnswer: 1 },
          { id: 540, text: "Which of the following is an emerging infectious disease?", options: ["Smallpox", "COVID-19", "Measles", "Polio"], correctAnswer: 1 },
          { id: 541, text: "The study of fungi is called:", options: ["Virology", "Mycology", "Bacteriology", "Parasitology"], correctAnswer: 1 },
          { id: 542, text: "The study of viruses is called:", options: ["Parasitology", "Virology", "Immunology", "Mycology"], correctAnswer: 1 },
          { id: 543, text: "Which type of microorganism is prokaryotic?", options: ["Bacteria", "Fungi", "Protozoa", "Algae"], correctAnswer: 0 },
          { id: 544, text: "Protozoa move using:", options: ["Cilia, flagella, or pseudopodia", "Spores", "Roots", "Muscles"], correctAnswer: 0 },
          { id: 545, text: "Which organism is both beneficial and harmful to humans?", options: ["Virus", "Bacteria", "Worms", "Prions"], correctAnswer: 1 },
          { id: 546, text: "The most common site for HAIs is the:", options: ["Eye", "Urinary tract", "Ear", "Nose"], correctAnswer: 1 },
          { id: 547, text: "Which practice breaks the chain of infection?", options: ["Wearing gloves", "Proper hand hygiene", "Sneezing openly", "Sharing needles"], correctAnswer: 1 },
          { id: 548, text: "Which of these is a vector-borne disease?", options: ["Cholera", "Malaria", "Influenza", "Tuberculosis"], correctAnswer: 1 },
          { id: 549, text: "Which of the following is a portal of exit?", options: ["Skin, nose, or mouth", "Bones", "Muscles", "Heart"], correctAnswer: 0 },
          { id: 550, text: "The key principle of infection control is:", options: ["Stop chain of infection", "Increase pathogen growth", "Reduce immunity", "Encourage spread"], correctAnswer: 0 }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Blood Components and Functions",
    description: "Dive into the composition of blood, blood grouping, and common hematological disorders.",
    sections: [
      {
        title: "Composition of Blood",
        content: "Blood consists of plasma (liquid) and formed elements: Red Blood Cells, White Blood Cells, and Platelets.",
        questions: [
          { id: 601, text: "What percentage of blood is plasma?", options: ["25%", "45%", "55%", "65%"], correctAnswer: 2 },
          { id: 602, text: "The red color of blood is due to:", options: ["Hemoglobin", "Myoglobin", "Albumin", "Fibrin"], correctAnswer: 0 },
          { id: 603, text: "The normal lifespan of a red blood cell is:", options: ["60 days", "90 days", "120 days", "200 days"], correctAnswer: 2 },
          { id: 604, text: "White blood cells are also called:", options: ["Erythrocytes", "Thrombocytes", "Leukocytes", "Platelets"], correctAnswer: 2 },
          { id: 605, text: "Which blood component is responsible for clotting?", options: ["Plasma", "RBCs", "Platelets", "WBCs"], correctAnswer: 2 },
          { id: 606, text: "Plasma makes up about what proportion of blood volume?", options: ["25%", "45%", "55%", "75%"], correctAnswer: 2 },
          { id: 607, text: "The main protein in plasma that maintains osmotic pressure is:", options: ["Globulin", "Albumin", "Fibrinogen", "Hemoglobin"], correctAnswer: 1 },
          { id: 608, text: "Which cell type lacks a nucleus in mammals?", options: ["RBC", "WBC", "Platelet", "Plasma cell"], correctAnswer: 0 },
          { id: 609, text: "Which WBC is the first responder to infection?", options: ["Neutrophils", "Eosinophils", "Basophils", "Lymphocytes"], correctAnswer: 0 },
          { id: 610, text: "Platelets are fragments of:", options: ["Megakaryocytes", "Lymphocytes", "Erythrocytes", "Monocytes"], correctAnswer: 0 }
        ]
      },
      {
        title: "Functions of Blood",
        content: "Transporting oxygen, nutrients, hormones, and removing wastes like urea and CO2.",
        questions: [
          { id: 611, text: "The primary function of RBCs is:", options: ["Clotting", "Carrying oxygen", "Fighting infection", "Producing antibodies"], correctAnswer: 1 },
          { id: 612, text: "Which nutrient does blood transport from the small intestine?", options: ["Oxygen", "Nutrients", "Hormones", "Enzymes"], correctAnswer: 1 },
          { id: 613, text: "Carbon dioxide is mainly transported in the blood as:", options: ["Carboxyhemoglobin", "Bicarbonate ion", "Dissolved CO₂", "Bound to plasma proteins"], correctAnswer: 1 },
          { id: 614, text: "The removal of urea is primarily the function of:", options: ["Liver", "Kidney", "Lungs", "Intestine"], correctAnswer: 1 },
          { id: 615, text: "Which WBC produces antibodies?", options: ["Neutrophil", "B-lymphocyte", "T-lymphocyte", "Monocyte"], correctAnswer: 1 },
          { id: 616, text: "Clot formation involves conversion of fibrinogen into:", options: ["Thrombin", "Platelets", "Fibrin", "Albumin"], correctAnswer: 2 },
          { id: 617, text: "The immune defense function of blood is carried out mainly by:", options: ["RBCs", "Platelets", "WBCs", "Plasma"], correctAnswer: 2 },
          { id: 618, text: "Hemoglobin binds oxygen in the:", options: ["Lungs", "Kidneys", "Stomach", "Intestine"], correctAnswer: 0 },
          { id: 619, text: "Hormones are transported in the blood via:", options: ["RBCs", "WBCs", "Plasma", "Platelets"], correctAnswer: 2 },
          { id: 620, text: "Blood clotting prevents:", options: ["Infection", "Loss of blood", "Oxygen transport", "Nutrient loss"], correctAnswer: 1 }
        ]
      },
      {
        title: "Blood Groups and Typing",
        content: "ABO and Rh grouping discovered by Karl Landsteiner.",
        questions: [
          { id: 621, text: "The universal donor blood group is:", options: ["A", "B", "AB", "O negative"], correctAnswer: 3 },
          { id: 622, text: "The universal recipient blood group is:", options: ["A", "B", "AB positive", "O negative"], correctAnswer: 2 },
          { id: 623, text: "Which antigen is responsible for the Rh factor?", options: ["A antigen", "B antigen", "D antigen", "C antigen"], correctAnswer: 2 },
          { id: 624, text: "A person with blood group AB has:", options: ["Only A antigen", "Only B antigen", "Both A and B antigens", "No antigen"], correctAnswer: 2 },
          { id: 625, text: "Blood group O has:", options: ["A antigen only", "B antigen only", "Both antigens", "No antigens"], correctAnswer: 3 },
          { id: 626, text: "If blood is agglutinated with anti-A serum, the person has:", options: ["Blood group O", "Blood group A", "Blood group B", "Blood group AB"], correctAnswer: 1 },
          { id: 627, text: "Which group lacks anti-A and anti-B antibodies?", options: ["A", "B", "O", "AB"], correctAnswer: 3 },
          { id: 628, text: "Hemolytic disease of the newborn is due to:", options: ["ABO incompatibility", "Rh incompatibility", "Malaria", "Iron deficiency"], correctAnswer: 1 },
          { id: 629, text: "Blood typing is essential before:", options: ["Surgery", "Transfusion", "Exercise", "Fasting"], correctAnswer: 1 },
          { id: 630, text: "Karl Landsteiner discovered:", options: ["Clotting factors", "Blood groups", "Plasma proteins", "WBCs"], correctAnswer: 1 }
        ]
      },
      {
        title: "Blood Disorders and Review",
        content: "Anemia, Leukemia, Hemophilia, and Sickle Cell Disease.",
        questions: [
          { id: 631, text: "Anemia is caused by deficiency of:", options: ["Calcium", "Iron", "Vitamin D", "Vitamin C"], correctAnswer: 1 },
          { id: 632, text: "Leukemia is cancer of:", options: ["RBCs", "WBCs", "Platelets", "Plasma"], correctAnswer: 1 },
          { id: 633, text: "Hemophilia is a disorder of:", options: ["Platelets", "Clotting factors", "RBCs", "Plasma"], correctAnswer: 1 },
          { id: 634, text: "Sickle cell anemia is due to abnormal:", options: ["WBCs", "Hemoglobin", "Platelets", "Plasma"], correctAnswer: 1 },
          { id: 635, text: "Polycythemia is characterized by:", options: ["Low RBC count", "High RBC count", "Low WBC count", "High platelet count"], correctAnswer: 1 },
          { id: 636, text: "Thrombocytopenia refers to deficiency of:", options: ["RBCs", "WBCs", "Platelets", "Hemoglobin"], correctAnswer: 2 },
          { id: 637, text: "Malaria parasites infect:", options: ["WBCs", "Platelets", "RBCs", "Plasma"], correctAnswer: 2 },
          { id: 638, text: "Hemophilia is more common in:", options: ["Females", "Males", "Both equally", "Newborns only"], correctAnswer: 1 },
          { id: 639, text: "Excessive WBC production occurs in:", options: ["Leukemia", "Anemia", "Hemophilia", "Polycythemia"], correctAnswer: 0 },
          { id: 640, text: "Aplastic anemia results from:", options: ["Bone marrow failure", "Kidney disease", "Lung infection", "Liver damage"], correctAnswer: 0 },
          { id: 641, text: "Blood helps regulate:", options: ["Temperature", "Sight", "Hearing", "Memory"], correctAnswer: 0 },
          { id: 642, text: "Which organ removes old RBCs?", options: ["Kidney", "Liver", "Spleen", "Heart"], correctAnswer: 2 },
          { id: 643, text: "Which vitamin is necessary for clotting?", options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], correctAnswer: 3 },
          { id: 644, text: "Which blood group has anti-B antibodies?", options: ["Group A", "Group B", "Group AB", "Group O"], correctAnswer: 0 },
          { id: 645, text: "Which is the rarest blood group?", options: ["O+", "AB-", "A+", "B+"], correctAnswer: 1 },
          { id: 646, text: "Hematology is the study of:", options: ["Heart", "Blood", "Lungs", "Kidney"], correctAnswer: 1 },
          { id: 647, text: "The pH of blood is approximately:", options: ["5.0", "6.8", "7.4", "8.2"], correctAnswer: 2 },
          { id: 648, text: "Which ion is essential for clotting?", options: ["Na⁺", "K⁺", "Ca²⁺", "Mg²⁺"], correctAnswer: 2 },
          { id: 649, text: "A person with type B blood can receive from:", options: ["A, O", "B, O", "AB only", "O only"], correctAnswer: 1 },
          { id: 650, text: "Erythropoietin is produced by:", options: ["Liver", "Kidney", "Heart", "Bone marrow"], correctAnswer: 1 }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "Nutrients and a Balanced Diet",
    description: "Learn about macro and micronutrients, the importance of water, and how to maintain a balanced diet.",
    sections: [
      {
        title: "Nutrients Basics",
        content: "Nutrients provide energy, structural materials, and regulating agents.",
        questions: [
          { id: 701, text: "Nutrients are substances required by the body to:", options: ["Produce energy", "Produce light", "Cause disease", "Store fat only"], correctAnswer: 0 },
          { id: 702, text: "Macronutrients include:", options: ["Vitamins and minerals", "Proteins, fats, and carbohydrates", "Water only", "Trace elements"], correctAnswer: 1 },
          { id: 703, text: "Micronutrients include:", options: ["Carbohydrates and fats", "Proteins", "Vitamins and minerals", "Water"], correctAnswer: 2 },
          { id: 704, text: "Nutrients are obtained mainly from:", options: ["Sunlight", "Food", "Water only", "Air"], correctAnswer: 1 },
          { id: 705, text: "Which nutrient provides the most energy per gram?", options: ["Carbohydrate", "Protein", "Fat", "Water"], correctAnswer: 2 }
        ]
      },
      {
        title: "Proteins",
        content: "Proteins are built from amino acids and are essential for repair and growth.",
        questions: [
          { id: 706, text: "Proteins are composed of:", options: ["Fatty acids", "Amino acids", "Glucose", "Nucleotides"], correctAnswer: 1 },
          { id: 707, text: "A complete protein source is:", options: ["Rice", "Beans", "Eggs", "Corn"], correctAnswer: 2 },
          { id: 708, text: "Proteins are essential for:", options: ["Energy only", "Muscle repair and growth", "Water balance", "Bone density"], correctAnswer: 1 },
          { id: 709, text: "Deficiency of protein in children may cause:", options: ["Rickets", "Kwashiorkor", "Scurvy", "Anemia"], correctAnswer: 1 },
          { id: 710, text: "Proteins help in:", options: ["Hormone production", "Oxygen transport", "Immune defense", "Both a and c"], correctAnswer: 3 },
          { id: 711, text: "Milk is an example of:", options: ["Plant protein", "Animal protein", "Fat only", "Carbohydrate"], correctAnswer: 1 },
          { id: 712, text: "Legumes are rich in:", options: ["Carbohydrates", "Protein", "Vitamins", "Fats"], correctAnswer: 1 },
          { id: 713, text: "Enzymes are mostly:", options: ["Fats", "Proteins", "Vitamins", "Minerals"], correctAnswer: 1 },
          { id: 714, text: "Hemoglobin is a:", options: ["Protein", "Carbohydrate", "Vitamin", "Mineral"], correctAnswer: 0 },
          { id: 715, text: "Protein deficiency can lead to:", options: ["Poor growth", "High blood pressure", "Diabetes", "Osteoporosis"], correctAnswer: 0 }
        ]
      },
      {
        title: "Vitamins and Minerals",
        content: "Differentiating between fat-soluble (A, D, E, K) and water-soluble (B, C) vitamins.",
        questions: [
          { id: 716, text: "Fat-soluble vitamins include:", options: ["A, D, E, K", "B, C", "B only", "C only"], correctAnswer: 0 },
          { id: 717, text: "Water-soluble vitamins include:", options: ["B and C", "A, D, E, K", "D and E", "A only"], correctAnswer: 0 },
          { id: 718, text: "Vitamin C deficiency leads to:", options: ["Rickets", "Scurvy", "Night blindness", "Anemia"], correctAnswer: 1 },
          { id: 719, text: "Vitamin D is essential for:", options: ["Blood clotting", "Calcium absorption", "Energy production", "Oxygen transport"], correctAnswer: 1 },
          { id: 720, text: "Excess fat-soluble vitamins can cause:", options: ["Toxicity", "Deficiency", "No effect", "Instant energy"], correctAnswer: 0 },
          { id: 721, text: "Vitamin K is needed for:", options: ["Vision", "Clotting", "Bone growth", "Immunity"], correctAnswer: 1 },
          { id: 722, text: "Water-soluble vitamins are:", options: ["Stored in large amounts", "Excreted easily", "Toxic if taken in small amounts", "Fat-soluble"], correctAnswer: 1 },
          { id: 723, text: "Night blindness is caused by deficiency of:", options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], correctAnswer: 0 },
          { id: 724, text: "Vitamin B12 is mainly found in:", options: ["Leafy vegetables", "Meat and eggs", "Fruits", "Legumes"], correctAnswer: 1 },
          { id: 725, text: "Vitamin E acts as a:", options: ["Coenzyme", "Antioxidant", "Hormone", "Mineral"], correctAnswer: 1 },
          { id: 726, text: "Macro-minerals include:", options: ["Iron, Zinc", "Calcium, Phosphorus", "Iodine only", "Selenium only"], correctAnswer: 1 },
          { id: 727, text: "Trace minerals include:", options: ["Sodium", "Potassium", "Iron, Zinc, Iodine", "Calcium"], correctAnswer: 2 },
          { id: 728, text: "Calcium is required for:", options: ["Muscle contraction", "Energy production", "Immune defense", "Digestion"], correctAnswer: 0 },
          { id: 729, text: "Iron deficiency leads to:", options: ["Rickets", "Anemia", "Night blindness", "Scurvy"], correctAnswer: 1 },
          { id: 730, text: "Iodine deficiency may cause:", options: ["Goiter", "Anemia", "Kwashiorkor", "Rickets"], correctAnswer: 0 },
          { id: 731, text: "Potassium is important for:", options: ["Nerve function", "Oxygen transport", "Vitamin absorption", "Hormone synthesis"], correctAnswer: 0 },
          { id: 732, text: "Sodium helps in:", options: ["Muscle contraction", "Vision", "Immune defense", "Protein synthesis"], correctAnswer: 0 },
          { id: 733, text: "Zinc is essential for:", options: ["Wound healing", "Energy storage", "Oxygen transport", "Clotting"], correctAnswer: 0 },
          { id: 734, text: "Magnesium helps:", options: ["Muscle function", "Blood clotting", "Immune defense", "Vitamin absorption"], correctAnswer: 0 },
          { id: 735, text: "Trace minerals are needed in:", options: ["Large amounts", "Small amounts", "Toxic amounts", "None"], correctAnswer: 1 }
        ]
      },
      {
        title: "Water and Balanced Diet",
        content: "Water is the solvent of life. A balanced diet prevents chronic diseases.",
        questions: [
          { id: 736, text: "Water makes up approximately what percentage of the human body?", options: ["30%", "50%", "60%", "70%"], correctAnswer: 3 },
          { id: 737, text: "Water is essential for:", options: ["Transport of nutrients", "Temperature regulation", "Waste removal", "All of the above"], correctAnswer: 3 },
          { id: 738, text: "The average human should drink how much water daily?", options: ["1 liter", "2–3 liters", "5 liters", "0.5 liter"], correctAnswer: 1 },
          { id: 739, text: "Water deficiency can cause:", options: ["Dehydration", "Obesity", "Anemia", "Diabetes"], correctAnswer: 0 },
          { id: 740, text: "Sweat helps in:", options: ["Digestion", "Temperature regulation", "Protein synthesis", "Bone growth"], correctAnswer: 1 },
          { id: 741, text: "A balanced diet provides:", options: ["All essential nutrients", "Only proteins", "Only fats", "Only vitamins"], correctAnswer: 0 },
          { id: 742, text: "Carbohydrates in a balanced diet provide:", options: ["Energy", "Hormones", "Enzymes", "Proteins"], correctAnswer: 0 },
          { id: 743, text: "Fruits and vegetables mainly provide:", options: ["Protein", "Vitamins and minerals", "Fats", "Water only"], correctAnswer: 1 },
          { id: 744, text: "Whole grains are a good source of:", options: ["Protein", "Fiber", "Minerals", "Vitamins"], correctAnswer: 1 },
          { id: 745, text: "Fats in the diet are needed for:", options: ["Energy storage", "Hormone production", "Vitamin absorption", "All of the above"], correctAnswer: 3 },
          { id: 746, text: "Malnutrition is due to:", options: ["Excess nutrient intake", "Lack of essential nutrients", "Drinking water", "Exercise"], correctAnswer: 1 },
          { id: 747, text: "A healthy diet should limit:", options: ["Sugars and saturated fats", "Vitamins", "Proteins", "Fiber"], correctAnswer: 0 },
          { id: 748, text: "Dairy products provide:", options: ["Calcium", "Iron", "Vitamin C", "Fiber"], correctAnswer: 0 },
          { id: 749, text: "Balanced diet prevents:", options: ["Heart disease", "Obesity", "Diabetes", "All of the above"], correctAnswer: 3 },
          { id: 750, text: "Iron from plant sources is called:", options: ["Heme iron", "Non-heme iron", "Calcium iron", "Magnesium iron"], correctAnswer: 1 }
        ]
      }
    ]
  }
];
