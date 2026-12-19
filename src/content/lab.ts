import type { LabEntry } from '../types/content'

/**
 * ENGINEERING LAB: small experiments, sensor tests and notes that aren't full
 * projects. A one-line `summary` shows collapsed; `body` (Markdown) shows when
 * the entry is opened. If this list is empty, the Lab section hides itself.
 */
export const labEntries: LabEntry[] = [
  {
    id: 'i2c-protocol-notes',
    title: 'I²C protocol notes',
    kind: 'notes',
    date: '2025-06',
    summary: 'My notes on the I²C communication protocol, the bus SPOT uses to drive its PCA9685 servo driver and read the MPU6050.',
    tags: ['I²C', 'Communication protocols', 'Embedded'],
    body: 'I²C is the two-wire bus (SDA for data, SCL for clock) that lets one controller talk to many devices by address. In SPOT, the ESP32-S3 talks to the PCA9685 PWM driver at address **0x40** on SDA = GPIO8 / SCL = GPIO9, and the MPU6050 IMU sits on separate I²C pins.\n\n[Read the full notes (PDF)](https://github.com/ratzz64/Tech-Notes-Repository/blob/main/I2C%20Protocol.pdf)',
    repoUrl: 'https://github.com/ratzz64/Tech-Notes-Repository',
  },
  {
    id: 'tech-notes',
    title: 'Tech notes repository',
    kind: 'notes',
    date: '2025-06',
    summary: 'A personal knowledge base of concise, practical notes on electronics and embedded systems, from communication protocols to sensors and beyond.',
    tags: ['Electronics', 'Embedded systems', 'Notes'],
    repoUrl: 'https://github.com/ratzz64/Tech-Notes-Repository',
  },
  {
    id: 'servo-ir-remote',
    title: 'Servo motor with an IR remote',
    kind: 'arduino',
    date: '2025-04',
    summary: 'Controlling a servo motor with an IR remote and an Arduino, simulated in Tinkercad. One of my 35+ Arduino projects.',
    tags: ['Arduino', 'IR remote', 'Servo', 'Tinkercad'],
    repoUrl: 'https://github.com/ratzz64/Basic-Arduino-Projects',
  },
]
