/**
 * ABOUT ME and hero text. Edit freely; keep it honest and in your own voice.
 * (Your name, title, one-paragraph intro and location are in src/config/site.ts.)
 */
export const about = {
  /** Short tags under the hero buttons. */
  heroFocus: ['Robotics', 'Embedded systems', 'Reinforcement learning', 'Computer vision', 'PCB design'],

  /** Big heading of the About section. */
  heading: 'I learn by building: sensors, servos, firmware and the code that ties them together.',

  /** About paragraphs. The first one is shown slightly brighter. */
  paragraphs: [
    "I'm Md. Ratbin Khan Rohan, a Mechatronics Engineering student at Khulna University of Engineering & Technology (KUET). I'm happiest where mechanics, electronics and software have to work together, and a robot only moves once all three agree.",
    'My biggest project so far is SPOT, a 3D-printed 12-DOF quadruped robot dog built around an ESP32-S3 and twelve MG996R servos. It reads hand gestures from a webcam with MediaPipe, and its walking gait was trained with reinforcement learning (PPO) in MuJoCo. Before that I built more than 35 Arduino projects in Tinkercad, from sensor interfacing to small automation systems, and practised schematic capture and PCB layout in Altium Designer.',
    "I write code in C, C++, Python and MATLAB, keep notes on what I learn (communication protocols like I²C, sensors and more), and I'm currently learning SolidWorks, Wolfram Mathematica and more ESP32. Outside engineering, I like gaming and movies.",
  ],

  /** "Engineering philosophy" steps (keep it to 4 for the layout). */
  philosophy: [
    { step: 'Design', note: 'Sketch, calculate, simulate' },
    { step: 'Build', note: 'Print, wire, solder, code' },
    { step: 'Test', note: 'Measure and troubleshoot' },
    { step: 'Document', note: 'Write down what I learned' },
  ],

  /** "What I enjoy building and learning" list. */
  enjoy: [
    'Making robots respond to people, like SPOT following hand signs',
    'Training controllers in simulation and taking them to hardware',
    'Programming ESP32 and Arduino boards and driving servos and sensors',
    'Designing circuits and turning them into PCBs',
    'Documenting projects so others can rebuild them',
  ],
}
