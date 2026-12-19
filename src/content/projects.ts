import type { Project } from '../types/content'

/**
 * ALL PROJECTS LIVE HERE. Featured projects are shown first, then this order.
 *
 * Each project links to its GitHub repo (`repo`): the project page shows the
 * repo's live stats and its README. `docs` adds a structured write-up; every
 * field is optional (see docs/ADDING-A-PROJECT.md).
 *
 * Images can be full URLs to files in your repos ("Raw" links), so you don't
 * need to copy photos into this website.
 */

const SPOT = 'https://raw.githubusercontent.com/ratzz64/SPOT-Robot-Dog/main'
const SPOT_BLOB = 'https://github.com/ratzz64/SPOT-Robot-Dog/blob/main'

export const projects: Project[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'spot-robot-dog',
    title: 'SPOT: hand-gesture-controlled robot dog',
    description:
      'A low-cost, 3D-printed 12-DOF quadruped that responds to hand signs seen by a webcam, with a walking gait trained by reinforcement learning in MuJoCo.',
    categories: ['robotics', 'embedded', 'simulation', 'programming'],
    technologies: ['ESP32-S3', 'PCA9685', 'MG996R servos', 'MPU6050', 'MediaPipe', 'MuJoCo MJX', 'Brax', 'PPO', 'Python', 'C++', '3D printing'],
    repo: 'ratzz64/SPOT-Robot-Dog',
    thumbnail: `${SPOT}/media/photos/spot_side_view.jpg`,
    status: 'in-progress',
    date: '2026-12',
    featured: true,
    extraLinks: [
      { label: 'Project report (PDF)', url: `${SPOT_BLOB}/docs/report/SPOT_Project_Report.pdf` },
      { label: 'Presentation (PDF)', url: `${SPOT_BLOB}/docs/presentation/SPOT_Presentation_white.pdf` },
      { label: 'Real test video', url: `${SPOT_BLOB}/media/videos/real_test_full.mp4` },
    ],
    docs: {
      overview:
        'SPOT is a low-cost, 3D-printed, 12-degree-of-freedom robot dog inspired by Boston Dynamics Spot. A laptop webcam watches my hand and the robot responds to hand signs: stand, sit, shake paw, bow, lie down, dance and walk. Its walking controller was trained with reinforcement learning in MuJoCo.\n\nThis is my **MTE 3200 (Special Studies and Project)** in the Department of Mechatronics Engineering, Khulna University of Engineering & Technology (KUET), supervised by **Shakil Mahmud Boby**, Assistant Professor.',
      problem:
        'Legged robots are usually expensive and rely on servos with position feedback. The challenge was to build one cheaply, using hobby MG996R servos **without feedback**, control it naturally without a remote, and still get a walking gait that tolerates the servos\' weak torque, limited speed, delay and backlash.',
      objectives: [
        'Build a 12-DOF 3D-printed quadruped controlled by an ESP32-S3 and a PCA9685 PWM driver',
        'Control it with hand gestures recognised by MediaPipe on a laptop, over Wi-Fi or USB',
        'Implement smooth, speed-limited pose behaviours: stand, sit, shake, bow, lie down and dance',
        'Train a walking policy with PPO in simulation that tolerates cheap servos',
      ],
      hardware: [
        { name: 'ESP32-S3 dev board', qty: 1, note: 'Main controller, Wi-Fi, pose engine' },
        { name: 'PCA9685 16-channel PWM driver', qty: 1, note: 'I²C address 0x40; SDA = GPIO8, SCL = GPIO9' },
        { name: 'MG996R metal-gear servo', qty: 12, note: '3 per leg: shoulder (hip roll), arm (thigh), knee' },
        { name: 'LiPo battery', qty: 1, note: 'Main power' },
        { name: '6 V / 20 A buck converter', qty: 1, note: 'Servo rail only; logic powered separately; common ground' },
        { name: 'MPU6050 IMU', qty: 1, note: 'Separate I²C pins; used by the RL runtime' },
        { name: '3D-printed body and legs', qty: 1, note: 'SpotMicro-style frame, about 2.0 kg total' },
        { name: 'Laptop with webcam', qty: 1, note: 'Runs the gesture controller' },
      ],
      software: [
        'Arduino (ESP32-S3 firmware v1.4)',
        'Adafruit PWM Servo Driver Library',
        'Python',
        'Google MediaPipe Hand Landmarker',
        'MuJoCo MJX',
        'Brax',
        'PPO (reinforcement learning)',
      ],
      circuitDiagrams: [{ src: `${SPOT}/docs/figures/circuit.png`, alt: 'SPOT circuit diagram', caption: 'ESP32-S3, PCA9685, 12 servos, buck converter and MPU6050' }],
      architecture:
        'Three parts work together:\n\n1. **Laptop:** webcam → MediaPipe Hand Landmarker → finger count → command, sent over **Wi-Fi UDP at 20 Hz** (or USB serial).\n2. **ESP32-S3:** receives the command and its pose engine moves all 12 joints together with eased, speed-limited motion through the PCA9685.\n3. **Simulation:** a PPO policy trained on 4,096 parallel simulated robots (MuJoCo MJX + Brax) learns the walking gait.',
      architectureImages: [
        { src: `${SPOT}/docs/figures/system_architecture.png`, alt: 'SPOT system architecture', caption: 'System architecture' },
        { src: `${SPOT}/docs/figures/gesture_workflow.png`, alt: 'Gesture recognition workflow', caption: 'Gesture workflow' },
        { src: `${SPOT}/docs/figures/rl_architecture.png`, alt: 'Reinforcement learning architecture', caption: 'RL training architecture' },
        { src: `${SPOT}/docs/figures/leg_kinematics.png`, alt: 'Leg kinematics', caption: 'Leg kinematics' },
      ],
      implementation:
        '**Gesture commands.** The number of raised fingers (index, middle, ring, pinky) selects a command:\n\n| Hand sign | Fingers (I M R P) | Command | Robot action |\n|---|:---:|:---:|---|\n| Open palm | 1 1 1 1 | STAND | Stands; hand movement sways and raises/lowers the body |\n| Fist | 0 0 0 0 | SIT | Sits on hind legs |\n| Index | 1 0 0 0 | SHAKE | Sits, shifts weight, waves front-left paw |\n| Index + middle | 1 1 0 0 | BOW | Play bow (front lowered) |\n| Three fingers | 1 1 1 0 | LIE | Folds all legs and lies down |\n| Pinky | 0 0 0 1 | DANCE | Sways and bobs in place |\n| Index + pinky | 1 0 0 1 | WALK | Slow creep walk while held |\n\n**Firmware.** An ESP32-S3 Arduino sketch (v1.4). In access-point mode it creates a Wi-Fi network called `SPOT-DOG` at 192.168.4.1, or it can join a 2.4 GHz hotspot. Over serial (115200 baud) it also accepts `g <GESTURE>`, `s <ch> <angle>` to move one servo, and `p` to print the pose.\n\n**Servo mapping (shoulder, arm, knee).** FL = 0, 1, 2 · FR = 3, 4, 5 · BL = 6, 7, 8 · BR = 9, 10, 11.\n\n**Geometry.** Thigh 107 mm (+30 mm offset), shin 118.5 mm plus a 20 mm foot radius, hip spacing 190 mm × 78 mm.',
      workingPrinciple:
        'Google MediaPipe\'s Hand Landmarker locates the hand in each webcam frame; from its landmarks the controller works out which fingers are raised, and that pattern maps to a command. A sign must be held for about **0.35 s** before it is sent, and the robot acts only when the sign changes. With no hand in view SPOT holds its pose.\n\nFor walking, a **PPO** policy is trained on 4,096 simulated robots in parallel. Servo torque, speed, delay, backlash and friction are **randomised** during training (domain randomisation), so the policy learns a gait that still works with imprecise, feedback-less servos. It walks with a diagonal trot.',
      results:
        '**Real-world gesture test:** 7 of 7 gesture changes recognised correctly (100%), with a sign-to-pose response of about 1 s (visual estimate) over Wi-Fi UDP at 20 Hz.\n\n**Simulation (learned walking policy):** 16 s of continuous walking without a fall, diagonal-trot gait at a measured **2.58 ± 0.15 Hz** (target 2.6 Hz), and a training-vs-playback joint error under 4 × 10⁻⁵ rad after 2 s.',
      media: [
        { src: `${SPOT}/media/gifs/real_test.gif`, alt: 'SPOT responding to hand gestures', caption: 'Real robot responding to hand signs' },
        { src: `${SPOT}/media/gifs/simulation_walking.gif`, alt: 'Learned walking policy in simulation', caption: 'Learned walking policy in MuJoCo' },
        { src: `${SPOT}/docs/figures/gait_analysis.png`, alt: 'Gait analysis graph', caption: 'Gait analysis' },
        { src: `${SPOT}/media/photos/spot_top_view_annotated.png`, alt: 'Annotated top view of SPOT', caption: 'Top view, annotated' },
      ],
      challenges: [
        {
          challenge: 'Cheap MG996R servos have no position feedback, limited torque and speed, delay and backlash, so a gait tuned for an ideal robot would fail on the real one.',
          solution: 'Randomised servo torque, speed, delay, backlash and friction while training the PPO policy, so it learned a gait that tolerates them.',
        },
        {
          challenge: 'Twelve servos need far more current than the ESP32 and sensors, all from one battery.',
          solution: 'Powered the servo rail alone from a 6 V / 20 A buck converter, with the logic powered separately and all grounds common.',
        },
        {
          challenge: 'A walking robot must stop safely if control is lost.',
          solution: 'WALK runs only while the sign is held, and always stops if the hand, the link or the laptop disconnects.',
        },
      ],
      futureImprovements: [
        'Run the learned walking policy on the real robot',
        'Add an on-board camera and Raspberry Pi 5 control, so no laptop is needed',
        'Add a music-reactive dance mode',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  {
    id: 'basic-arduino-projects',
    title: '35+ Arduino projects in Tinkercad',
    description:
      'A collection of more than 35 beginner Arduino projects, each simulated in Tinkercad Circuits: sensor interfacing, actuators, small automation systems and ATtiny85 builds.',
    categories: ['embedded', 'electronics', 'automation'],
    technologies: ['Arduino', 'C++', 'ATtiny85', 'Tinkercad Circuits', 'Arduino IDE'],
    repo: 'ratzz64/Basic-Arduino-Projects',
    date: '2025-04',
    featured: true,
    docs: {
      overview:
        'A growing collection of more than 35 Arduino projects for beginners, all built and simulated in **Tinkercad Circuits**. Each project lives in its own folder with the sketch, a README, and simulation screenshots and notes.',
      objectives: [
        'Practise interfacing common sensors and actuators with Arduino',
        'Build small, real-world style systems such as alarms, sanitisers and traffic lights',
        'Keep every project simulation-ready and documented so others can learn from it',
      ],
      hardware: [
        { name: 'Arduino board' },
        { name: 'ATtiny85', note: 'Microcontroller add-on projects' },
        { name: 'Ultrasonic sensor' },
        { name: 'IR sensor and IR remote' },
        { name: 'Photodiode' },
        { name: 'Temperature sensor' },
        { name: 'Servo motors' },
        { name: 'Buzzers and LEDs' },
      ],
      software: ['Tinkercad Circuits (simulation)', 'Arduino IDE', 'C++'],
      implementation:
        'Projects are grouped into five areas:\n\n- **Sensor interfacing:** ultrasonic, IR, photodiode and temperature sensors\n- **Actuators:** servo motors, buzzers and LEDs\n- **Automation:** hand sanitisers and alarms\n- **Fun projects:** a piano, light demos and dimmers\n- **Microcontroller add-ons:** ATtiny85-based projects\n\nReal-world themes include fire alarms, smart sanitisers and traffic-light controllers. One example is a **servo motor controlled with an IR remote**.\n\nEach project folder holds a `.cpp` sketch, a `README.md`, and simulation screenshots and notes.',
    },
  },

  // ---------------------------------------------------------------------------
  {
    id: 'altium-pcb-design',
    title: 'PCB design in Altium Designer',
    description:
      'A beginner PCB project made while learning Altium Designer: schematic capture, PCB layout, and fabrication outputs such as Gerber files and a BOM.',
    categories: ['pcb', 'electronics'],
    technologies: ['Altium Designer', 'Schematic capture', 'PCB layout', 'Gerber', 'BOM'],
    repo: 'ratzz64/Altium-Projects',
    date: '2025-04',
    featured: true,
    docs: {
      overview:
        'A simple PCB design project I made while learning the basics of Altium Designer, practising the full flow from schematic to fabrication-ready files.',
      objectives: ['Draw a schematic in Altium Designer', 'Lay out the PCB', 'Generate fabrication outputs: Gerber files and a bill of materials (BOM)'],
      software: ['Altium Designer'],
      implementation:
        'The project is organised into four folders:\n\n- **Schematic:** the circuit schematic\n- **PCB Layout:** the board layout\n- **Libraries:** custom or third-party parts\n- **Outputs:** Gerber files, BOM and other fabrication files\n\nTo open it, download the repository and open the `.PrjPCB` project file in Altium Designer. Gerbers are generated through **File → Fabrication Outputs**.',
    },
  },

  // ---------------------------------------------------------------------------
  {
    id: 'mie-robolution-techathon',
    title: 'MIE Robolution Techathon',
    description: 'My solutions to the case assigned in the MIE Robolution Techathon, organised as quick fixes, tech tricks, bonus boosters and a big idea.',
    categories: ['robotics'],
    technologies: [],
    repo: 'ratzz64/MIE-Robolution-Techathon-',
    date: '2025-04',
    docs: {
      overview:
        'My solutions to the case assigned at the MIE Robolution Techathon. The repository is organised into four parts:\n\n- **A. Quick Fixes**\n- **B. Tech Tricks**\n- **C. Bonus Boosters**\n- **D. Big Idea**',
    },
  },
]
