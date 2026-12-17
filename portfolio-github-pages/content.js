// Edit the text inside the quotes. Keep commas between items.
// Each line in "about" or "details" is a separate paragraph.
const profile = {
  "title": "Iskandar's Portfolio",
  "description": "Iskandar Ergashev’s engineering portfolio.",
  "aboutHeading": "About Me",
  "about": [
    "Hello! I'm Iskandar Ergashev, currently a 3rd Year Junior studying Electrical and Computer Engineering at CMU and minoring in Robotics.",
    "I like designing Robots full stack and have strong hands-on experience from personal projects (check them out above!) and intenrships. I'm currently really interested in AV and the Physical AI industry.",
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
      "I started with the mounting plate you see in the assembly sequence. I designed the custom parts in Onshape, 3D-printed and laser-cut them, then wired each of the four positions by hand.",
      "I wrote the software that runs the hardware-in-the-loop tests. The operator can start a batch from one screen and follow each module’s progress through flashing and end-of-line testing, with live telemetry for all four."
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
    context: "Carnegie Mellon · Mobile Robotics · Fall 2026",
    intro: "At first, we tuned a controller for each airframe. That made it hard to tell whether a faster lap came from better hardware or better tuning.",
    details: [
      "My teammates and I built a simulator in Python and MuJoCo for racing, payload delivery and cave exploration. We used reinforcement learning to train one racing pilot on 2,048 drone designs. That let us compare different arms, propellers, motors and batteries with the same pilot.",
      "Our fastest design cut lap time from 2.47 to 2.23 seconds, but energy use rose from 1.73 to 2.15 Wh per lap. The most efficient design used 0.81 Wh and finished in 2.82 seconds.",
      "I also tested how the drone handled disturbances. After I adjusted the timing along the flight path, the drone finished 38 of 40 held-out races, up from 7.",
      "For the cave search, I implemented mapping and replanning in flight. On the flat course, the drone with 2D LiDAR and a thermal camera was the first home at 27.1 seconds. In a second cave with a vertical shaft, both 2D LiDAR setups timed out."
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
    intro: "My teammate and I had a week to build SecBot, a rover that could find its way around a room it had never seen.",
    details: [
      "I drew the chassis in AutoCAD, laser-cut it and wired the sensors to a Raspberry Pi 5. The round unit on top is the LiDAR. It scans a full circle around the rover while encoders measure how far the wheels turn.",
      "I combined those readings to estimate SecBot’s position and update a 2D occupancy grid as it drove. That’s the map on the laptop in the second photo. SecBot also used the scans to steer around moving obstacles."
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
    intro: "At the Mellon Institute, I turned the research group’s simulation code into a Python package that researchers could install with Conda.",
    details: [
      "I split the codebase into modules and managed releases across the group’s environments. I also set up GitHub Actions to run unit tests and code quality checks whenever the team changed the code.",
      "That gave researchers working on separate Git branches a way to check their changes before merging them back into the shared package."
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
