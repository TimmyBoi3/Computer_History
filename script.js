// content
const milestones = [
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Abacus_%28PSF%29.png/1280px-Abacus_%28PSF%29.png",
    name: "Abacus (c. 2700 BC)",
    description: "The abacus is one of the earliest known calculating devices, developed to perform counting and basic arithmetic. It uses rods or wires with beads that can be moved to represent numbers in a positional system. This replaced finger-counting and tallying with stones as a more structured way to calculate.",
    impact: "The abacus allowed faster and more reliable addition and subtraction than manual counting. It reduced errors when working with large numbers and made trade and commerce more efficient. Merchants, bankers, and officials depended on it for daily operations. Over time, the abacus became the foundation of structured calculation methods that inspired later computational tools."
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Babbages_Analytical_Engine%2C_1834-1871._%289660574685%29.jpg",
    name: "Analytical Engine (1837)",
    description: "Charles Babbage designed the Analytical Engine, a mechanical general-purpose computer. It included components for memory, arithmetic, and a control unit, resembling modern computer architecture. Ada Lovelace even wrote algorithms for it, earning recognition as the first computer programmer.",
    impact: "Although never fully built, the Analytical Engine introduced the idea of a programmable machine. It established the stored-program concept, separating hardware from instructions. This laid the groundwork for modern computing theory. Its vision inspired future generations to pursue practical computers."
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/HollerithMachine.CHM.jpg/1280px-HollerithMachine.CHM.jpg",
    name: "Tabulating Machine (1890)",
    description: "Herman Hollerith developed the tabulating machine to process U.S. Census data. It used punched cards to record and analyze information automatically. This invention reduced the massive workload of census-taking.",
    impact: "The machine cut census processing time from eight years to just one. It proved the effectiveness of automation in handling large-scale data. Businesses and governments quickly adopted the technology for data processing. Hollerith’s company eventually became IBM, a cornerstone of modern computing."
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/ENIAC_Penn1.jpg/1280px-ENIAC_Penn1.jpg",
    name: "ENIAC (1945)",
    description: "The Electronic Numerical Integrator and Computer (ENIAC) was the first large-scale general-purpose electronic computer. Built with thousands of vacuum tubes, it could perform complex calculations at unprecedented speeds. It was originally designed for military purposes.",
    impact: "ENIAC was about 1,000 times faster than electromechanical computers of its time. It demonstrated the enormous potential of electronic computing. Despite its size and maintenance needs, it proved the viability of programmable machines. ENIAC’s success marked the beginning of modern computing as a field."
  },
    {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Transistors.agr.jpg/1280px-Transistors.agr.jpg",
    name: "Transistor (1947)",
    description: "The transistor, invented at Bell Labs, replaced bulky and unreliable vacuum tubes. It was much smaller, more durable, and required less power. This breakthrough transformed electronics entirely.",
    impact: "The transistor made second-generation computers smaller, faster, and far more efficient. Reliability improved dramatically, reducing failures caused by overheating. Computers became more practical for universities, businesses, and governments. This innovation fueled rapid growth in computer research and design."
  },
    {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/NXP_PCF8577C_LCD_driver_with_I%C2%B2C_%28Colour_Corrected%29.jpg/1024px-NXP_PCF8577C_LCD_driver_with_I%C2%B2C_%28Colour_Corrected%29.jpg",
    name: "Integrated Circuit (1958)",
    description: "Jack Kilby and Robert Noyce independently developed the integrated circuit (IC). It placed multiple transistors and components onto a single silicon chip. This allowed miniaturization and mass production of electronics.",
    impact: "ICs enabled the third generation of computers, which were faster, cheaper, and more compact. The technology made it possible to build powerful machines at lower costs. It also opened the way for widespread personal and business use. Integrated circuits remain at the heart of modern electronics today."
  },
    {
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b9/C4004_two_lines.jpg",
    name: "Microprocessor (1971)",
    description: "Intel introduced the 4004, the first commercially available microprocessor. It integrated the CPU onto a single chip, combining computing power into a compact design. This marked the beginning of the microcomputer era.",
    impact: "The microprocessor sparked the personal computer revolution. By drastically lowering cost and size, it put computing power into homes and small businesses. It also expanded opportunities for software development. This invention remains the backbone of nearly all modern digital devices."
  },
    {
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Crystal_Project_computer.png",
    name: "Personal Computers (1970s–1980s)",
    description: "Companies like Apple, IBM, and Commodore released affordable personal computers. These systems brought computing out of laboratories and corporations and into homes and offices. Widespread adoption created a new digital culture.",
    impact: "Personal computers made computing accessible to the general public. They revolutionized education, work, and entertainment by enabling word processing, spreadsheets, and games. Software industries grew rapidly alongside hardware. PCs laid the foundation for the interconnected world of today."
  },
    {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/WWW-LetShare.svg/1280px-WWW-LetShare.svg.png",
    name: "World Wide Web (1991)",
    description: "Tim Berners-Lee created the World Wide Web, linking hypertext documents accessible through browsers. It built on the internet to create a global system for sharing information. The web quickly became central to communication and business.",
    impact: "The WWW transformed computers into gateways for knowledge and commerce. It enabled e-commerce, online education, and global collaboration. Societies became more interconnected as information became accessible worldwide. The web remains one of the most influential inventions in modern history."
  },
    {
    image: "https://upload.wikimedia.org/wikipedia/commons/6/64/Dall-e_3_%28jan_%2724%29_artificial_intelligence_icon.png",
    name: "Artificial Intelligence (2010s–Present)",
    description: "Advances in AI, particularly deep learning, allowed computers to recognize images, speech, and patterns. AI systems can now make decisions, generate content, and learn from data. These breakthroughs have entered industries from healthcare to finance.",
    impact: "AI expanded automation to tasks once thought uniquely human. It powers virtual assistants, recommendation engines, and self-driving cars. Businesses use AI for analysis, personalization, and optimization. While transformative, it also raises challenges in ethics, bias, and employment."
  }
];

// button finder
const buttons = document.querySelectorAll(".interact");

// find the existing infoBox in your HTML
const infoBox = document.getElementById("infoBox");

// button logic
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const index = button.dataset.index;
    const data = milestones[index];     

    infoBox.innerHTML = `
      <h2>${data.name}</h2>
      ${data.image ? `<img src="${data.image}" alt="${data.name}" 
        style="max-width: 300px; float: right; margin: 0 0 10px 15px; border-radius: 8px;">` : ""}
      <p><strong>Brief Description:</strong> ${data.description}</p>
      <div style="margin-top:10px;">
        <strong>Performance Impact:</strong> ${data.impact}
      </div>
      <div style="clear: both;"></div>
    `;
  });
});

document.querySelector('.navbut a[href="#4"]').addEventListener('click', () => {
    const overlay = document.getElementById('flashOverlay');
    const sound = document.getElementById('flashSound');
    sound.currentTime = 0; // rewind to start
    sound.play();
    overlay.style.opacity = 1;
    setTimeout(() => overlay.style.opacity = 0, 1000);
});

