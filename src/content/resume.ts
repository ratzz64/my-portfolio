import type { ResumeData } from '../types/content'

/**
 * RESUME. public/resume.pdf is the downloadable CV (keep the file name, or
 * change `file` below). Empty arrays are fine: their headings are hidden
 * automatically. Only list what you have actually done.
 */
export const resume: ResumeData = {
  file: 'resume.pdf',
  education: [
    {
      institution: 'Khulna University of Engineering & Technology (KUET)',
      degree: 'B.Sc. in Mechatronics Engineering',
      period: '2023 – Present',
      location: 'Khulna, Bangladesh',
      details: [
        'Special Studies and Project (MTE 3200): SPOT, a hand-gesture-controlled quadruped robot dog, supervised by Shakil Mahmud Boby, Assistant Professor',
      ],
    },
  ],
  experience: [
    // Add internships, lab roles, club/team positions and freelance work here. Example shape:
    // {
    //   role: 'Firmware member',
    //   organization: 'University Robotics Club',
    //   period: 'Jan 2027 – present',
    //   points: ['What you did, with a number if you have one'],
    // },
  ],
  certifications: [],
  achievements: [],
  /** Project ids (from src/content/projects.ts) to list in the resume summary. */
  highlightedProjects: ['spot-robot-dog', 'basic-arduino-projects', 'altium-pcb-design'],
}
