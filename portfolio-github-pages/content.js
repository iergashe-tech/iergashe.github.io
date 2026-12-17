// Edit the text inside the quotes. Keep commas between items.
// Each line in "about" or "details" is a separate paragraph.
const profile = {
  "title": "Iskandar's Portfolio",
  "description": "Iskandar Ergashev’s engineering portfolio.",
  "aboutHeading": "About Me",
  "about": [
    "Hello! I'm Iskandar Ergashev, currently a 3rd Year Junior studying Electrical and Computer Engineering at CMU and minoring in Robotics.",
    "I like designing Robots full stack and have strong hands-on experience from personal projects (check them out above!) and internships. I'm currently really interested in AV and the Physical AI industry.",
    "A lot of my work and experience has been around hardware integration and robotic bring-up. I’ve worked on projects involving LiDAR, sensor fusion, and moving robots, taken courses in logic design and robot algorithms, and circuit analysis, and spent a lot of time working with both software and hardware."
  ],
  "email": "iergashe@andrew.cmu.edu",
  "linkedIn": "https://www.linkedin.com/in/iskan-erg"
};

// Projects appear in this order, starting at the top left.
// To add one, copy a project block, give it a unique id and update its text.
// Keep existing ids so saved links to individual projects still work.
// Upload photos and videos to assets/ and use their exact filenames below.
const projects = [
  {
    id: "jetson-fixture",
    title: "Jetson test fixture",
    image: "assets/fixture.webp",
    media: [
      {
        type: "photo",
        src: "assets/jetson-assembly.gif",
        poster: "assets/jetson-assembly-thumb.jpg",
        label: "Assembly",
        alt: "The fixture takes shape in five stages, from a bare mounting plate to four wired Jetson test positions."
      },
      {
        type: "photo",
        src: "assets/jetson-station.jpg",
        label: "Test station",
        alt: "The completed PreScalar test station with four Jetson modules, clamps, wiring and the test interface on the screen."
      }
    ],
    context: "PreScalar · Hardware internship · Summer 2026",
    intro: "At PreScalar, I built a station that can flash firmware and run tests on four NVIDIA Jetson Orin modules at once.",
    details: [
      "I designed the mechanical assembly in Onshape and fabricated custom mounting plates, module enclosures and camera mounts using 3D printing and laser cutting. I also handled the electrical integration and wiring of all four independent test bays.",
      "I developed the complete software stack for the fixture, from the firmware flashing scripts to the camera drivers responsible for scanning each Jetson’s barcode. Each module’s serial number was associated with its corresponding test bay, allowing the system to track individual devices throughout the provisioning and testing process.",
      "I also wrote the provisioning driver and integrated it with the flashing and end-of-line testing workflows. I developed a centralized operator interface that allowed all four bays to run concurrently, displaying real-time telemetry, execution logs and individual test results for each module."
    ]
  },
  {
    id: "drone-co-design",
    title: "Drone co-design",
    image: "assets/drone.webp",
    media: [
      {
        type: "video",
        src: "assets/drone-race.mp4",
        poster: "assets/drone-race.jpg",
        label: "Race · 0:07",
        alt: "Two controllers fly the same simulated drone through a figure-eight course.",
        caption: "On the same drone, the learned pilot (blue) flew the course in 2.75 seconds. The tuned controller (white) took 5.75 seconds."
      },
      {
        type: "video",
        src: "assets/drone-cave.mp4",
        poster: "assets/drone-cave.jpg",
        label: "Cave · 0:30",
        alt: "Four sensor combinations guide the same drone through a simulated cave in low light.",
        caption: "We kept the airframe and controller fixed and tried four sensor combinations. Each drone had to find a heat source and return to the entrance."
      }
    ],
    context: "Carnegie Mellon · 16362 Mobile Robot Algorithms · Fall 2026",
    intro: "For our final project in CMU’s 16-362 Mobile Robot Algorithms Laboratory, my teammates and I developed a drone co-design platform in Python and MuJoCo. Our goal was to optimize a drone’s physical design alongside the algorithms responsible for its autonomous behavior, given a specific task, environment and budget.",
    details: [
      "We structured the platform around two optimization loops. The outer loop used CMA-ES to explore combinations of motors, propellers, batteries and frame geometries. Each configuration produced a different set of vehicle dynamics, including mass, inertia, drag and available thrust. The inner loop evaluated how effectively each drone could complete its assigned task through trajectory planning and flight control.",
      "For autonomous racing, we initially implemented a cascaded position and rate controller. We later trained a reinforcement learning policy across 2,048 drone configurations, allowing the controller to adapt to different vehicle dynamics. The policy used the drone’s estimated state, physical parameters and upcoming gate positions to generate thrust and angular velocity commands.",
      "I worked on trajectory timing and robustness, investigating how the drone responded to disturbances while following a planned flight path. Adjusting the timing along the trajectory improved race completion from 7 to 38 out of 40 test scenarios.",
      "We extended the platform to autonomous cave exploration, where the drone had to locate a heat source in an unfamiliar, low-light environment and return to its starting position. I worked on mapping and online path replanning, exploring how the drone’s position and orientation, sensor observations and evolving map informed its navigation decisions.",
      "This also gave us an opportunity to study how sensor selection affects localization, mapping and planning. We compared four combinations of LiDAR, depth, RGB and thermal cameras. While 2D LiDAR performed well in horizontal tunnels, its limited vertical perception became a significant constraint when navigating shafts. Both planar configurations failed the vertical exploration task, while the 3D LiDAR and thermal camera configuration completed it in 36 seconds.",
      "Across our racing experiments, the co-design framework produced a 9.8% reduction in lap time when optimized for speed and a 53% reduction in energy consumption when optimized for efficiency. The project brought together vehicle dynamics, perception, motion planning and feedback control, demonstrating how decisions in each area influence the overall design of a mobile robot."
    ],
    references: [
      ["Robot Co-design: Beyond the Monotone Case", "https://arxiv.org/abs/1902.05880"],
      ["Co-Design Optimisation of Morphing Topology and Control of Winged Drones", "https://arxiv.org/html/2309.13948"]
    ]
  },
  {
    id: "slam-rover",
    title: "SLAM rover",
    image: "assets/rover.webp",
    media: [
      {
        type: "photo",
        src: "assets/rover-first-place.jpg",
        label: "First place",
        alt: "Iskandar and his teammate holding the rover in front of the first-place announcement for Team SecBot in the hackathon’s general track."
      },
      {
        type: "photo",
        src: "assets/rover-map.jpg",
        label: "Room map",
        alt: "The rover near a doorway, with its LiDAR map on the laptop in front of it."
      },
      {
        type: "video",
        src: "assets/rover-demo.mp4",
        poster: "assets/rover-poster.jpg",
        label: "Video · 0:10",
        alt: "The rover drives across the floor and turns near a doorway."
      }
    ],
    context: "Hackberry Pi Hackathon · First place, general track",
    intro: "My friend Omar and I had a week to build SecBot, a rover that could find its way around a room it had never seen. We entereed the general track for the Hackberry Pi CMU Hardware Hackathon, we won.",
    details: [
      "We drew the chassis in AutoCAD, laser-cut it and wired the sensors to a Raspberry Pi 5. The round unit on top is the RP LiDAR. It scans a full circle around the rover while encoders measure how far the wheels turn.",
      "We combined those readings to estimate SecBot’s position and update a 2D occupancy grid as it drove. That’s the map on the laptop in the second photo. SecBot also used the scans to steer around moving obstacles."
    ]
  },
  {
    id: "wordle-fpga",
    title: "Wordle on an FPGA",
    image: "assets/fpga.webp",
    imageCredit: "Real Digital Boolean Board",
    context: "Digital design · SystemVerilog",
    intro: "I built a Wordle-style game in SystemVerilog. The FPGA handles everything from reading a guess to displaying the result over HDMI.",
    details: [
      "I split the design into a controller and a datapath. The controller uses a hierarchy of finite-state machines to step through each turn. The datapath checks which positions in a guess match the target.",
      "The board runs at 100 MHz, and a button press can arrive anywhere between clock edges. I wrote testbenches to check how the design synchronized those inputs and scored guesses, then used Vivado to generate the bitstream for the board."
    ]
  },
  {
    id: "simulation-package",
    title: "Scientific simulation toolkit",
    image: "assets/software.webp",
    context: "Mellon Institute · SURA fellowship · Summer 2025",
    intro: "Through Carnegie Mellon’s Summer Undergraduate Research Apprenticeship (SURA) program, I worked under Maria Kurnikova and Ben Koby in the Department of Theoretical Chemistry at the Mellon Institute. My research focused on making scientific simulation tools more accessible to researchers.",
    details: [
      "I modernized the existing simulation workflow by replacing legacy shell scripts with Python, restructuring the codebase into reusable modules and managing software dependencies across different computing environments.",
      "I also implemented automated testing and code quality checks through GitHub Actions, allowing researchers to validate their changes before merging them into the shared codebase.",
      "The project culminated in the publication of my first Anaconda package, allowing researchers to install and run the simulation toolkit through Conda."
    ]
  },
  {
    id: "color-tracking-goalie",
    title: "Autonomous Color-Tracking Goalie",
    image: "assets/goalie.webp",
    media: [
      {
        type: "video",
        src: "assets/goalie-demo.mp4",
        poster: "assets/goalie-demo.jpg",
        label: "Goalie demo",
        alt: "The paddle swings in both directions as an orange ping-pong ball rolls toward the goal."
      }
    ],
    context: "Robotics · Computer vision",
    intro: "I built a tabletop goalie that follows an orange ping-pong ball and swings a paddle into its path.",
    details: [
      "The ball’s color gave me a simple way to track it. In each camera frame, I used OpenCV to isolate the orange pixels and locate the ball. I converted that position into a motor command and sent it to an Arduino.",
      "A high-speed servo pivots the goalie across the opening. I designed the parts in Autodesk software and made them with a 3D printer and a laser cutter."
    ]
  }
];
