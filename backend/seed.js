const bcrypt = require('bcryptjs');
const Group = require('./models/Group');
require('dotenv').config();

const seedGroup = async () => {
  try {
    const password = await bcrypt.hash('grouppass123', 12);

    const sampleGroup = {
      groupName: 'Group Manager',
      groupCode: 'GM001',
      teamId: 'TEAM-17',
      password,
      allowedEmails: [
        'member1@example.com',
        'member2@example.com',
        'member3@example.com',
        'member4@example.com',
        'member5@example.com'
      ],
      members: [
        {
          name: 'Arun Kumar',
          regNo: '22CSE101',
          dept: 'Computer Science and Engineering',
          year: 'III Year',
          photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
          portfolio: {
            skills: ['React', 'Node.js', 'MongoDB', 'UI Systems'],
            portfolioUrl: 'https://github.com/arunkumar',
            github: 'https://github.com/arunkumar',
            linkedin: 'https://linkedin.com/in/arunkumar',
            bio: 'Captain of the team and full-stack lead building collaboration tools for student communities.'
          }
        },
        {
          name: 'Nisha Reddy',
          regNo: '22CSE118',
          dept: 'Computer Science and Engineering',
          year: 'III Year',
          photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
          portfolio: {
            skills: ['Python', 'Django', 'AWS', 'Project Planning'],
            portfolioUrl: 'https://linkedin.com/in/nishareddy',
            github: 'https://github.com/nishareddy',
            linkedin: 'https://linkedin.com/in/nishareddy',
            bio: 'Vice-captain who coordinates sprint planning and designs scalable backend services.'
          }
        },
        {
          name: 'Rahul Verma',
          regNo: '22ECE041',
          dept: 'Electronics and Communication',
          year: 'III Year',
          photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
          portfolio: {
            skills: ['IoT', 'Embedded C', 'Sensors', 'Data Logging'],
            portfolioUrl: 'https://github.com/rahulverma',
            github: 'https://github.com/rahulverma',
            linkedin: 'https://linkedin.com/in/rahulverma',
            bio: 'Manager of operations and hardware integration for smart monitoring systems.'
          }
        },
        {
          name: 'Meera Iyer',
          regNo: '22IT076',
          dept: 'Information Technology',
          year: 'III Year',
          photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
          portfolio: {
            skills: ['Figma', 'Accessibility', 'Content Design'],
            portfolioUrl: 'https://linkedin.com/in/meeraiyer',
            github: 'https://github.com/meeraiyer',
            linkedin: 'https://linkedin.com/in/meeraiyer',
            bio: 'Design systems contributor focused on intuitive interfaces and user journeys.'
          }
        },
        {
          name: 'Sanjay Patel',
          regNo: '22AIML052',
          dept: 'AI and Machine Learning',
          year: 'III Year',
          photo: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=400&q=80',
          portfolio: {
            skills: ['Machine Learning', 'Python', 'TensorFlow', 'Data Visualization'],
            portfolioUrl: 'https://github.com/sanjaypatel',
            github: 'https://github.com/sanjaypatel',
            linkedin: 'https://linkedin.com/in/sanjaypatel',
            bio: 'Analytics specialist turning group activity into meaningful insights and dashboards.'
          }
        }
      ],
      projects: {
        ongoing: [
          {
            name: 'Group Attendance Hub',
            description: 'Web platform for tracking meetings, role ownership, and submissions across the team.',
            members: ['Arun Kumar', 'Nisha Reddy', 'Meera Iyer']
          },
          {
            name: 'Smart Lab Monitor',
            description: 'IoT dashboard for monitoring device usage, room conditions, and maintenance logs in real time.',
            members: ['Rahul Verma', 'Sanjay Patel']
          },
          {
            name: 'Showcase Portfolio Engine',
            description: 'Shared publishing pipeline for member portfolios, achievements, and event highlights.',
            members: ['Arun Kumar', 'Meera Iyer']
          }
        ],
        future: [
          {
            name: 'Group Manager Mobile',
            description: 'Mobile companion for attendance alerts, announcements, and quick approvals.',
            status: 'Planning'
          },
          {
            name: 'Research Collaboration Board',
            description: 'Shared space for idea validation, faculty mentoring, and document review workflows.',
            status: 'Research'
          },
          {
            name: 'Placement Prep Tracker',
            description: 'Internal system to monitor coding goals, mock interviews, and progress milestones.',
            status: 'Ideation'
          }
        ]
      },
      achievements: [
        {
          title: 'National Hackathon Finalist',
          description: 'Reached the finals with a collaboration and analytics platform for student teams.',
          date: new Date('2024-09-15')
        },
        {
          title: 'Best Department Project',
          description: 'Won the department showcase award for the Smart Lab Monitor concept.',
          date: new Date('2024-12-10')
        },
        {
          title: 'Research Poster Selection',
          description: 'Selected to present our human-centered dashboard work at the college innovation expo.',
          date: new Date('2025-01-25')
        },
        {
          title: 'Open Source Sprint Recognition',
          description: 'Recognized for consistent contributions to student community tools.',
          date: new Date('2025-02-18')
        }
      ],
      contacts: [
        {
          role: 'Captain',
          name: 'Arun Kumar',
          phone: '+91 98765 43210',
          collegeEmail: 'arun.kumar@college.edu',
          personalEmail: 'arun.teamlead@gmail.com',
          twitter: 'https://twitter.com/arunkumar',
          linkedin: 'https://linkedin.com/in/arunkumar'
        },
        {
          role: 'Vice-Captain',
          name: 'Nisha Reddy',
          phone: '+91 98765 43211',
          collegeEmail: 'nisha.reddy@college.edu',
          personalEmail: 'nishareddy@gmail.com',
          twitter: 'https://twitter.com/nishareddy',
          linkedin: 'https://linkedin.com/in/nishareddy'
        },
        {
          role: 'Manager',
          name: 'Rahul Verma',
          phone: '+91 98765 43212',
          collegeEmail: 'rahul.verma@college.edu',
          personalEmail: 'rahul.verma.pm@gmail.com',
          twitter: 'https://twitter.com/rahulverma',
          linkedin: 'https://linkedin.com/in/rahulverma'
        }
      ],
      domainInfo: {
        tagline: 'One secure place to manage our team, projects, and progress.',
        description: 'Group Manager is a collaborative student team focused on building dependable digital tools, showcasing member growth, and documenting every milestone of the group in one place.',
        website: 'https://groupmanager.example.com',
        focusAreas: ['Web Applications', 'IoT Systems', 'Data Analytics', 'Team Operations']
      }
    };

    await Group.replaceOne({ groupCode: sampleGroup.groupCode }, sampleGroup, { upsert: true });
    console.log('Sample group synced: GM001 / grouppass123');
  } catch (error) {
    console.error('Seed error:', error);
  }
};

module.exports = seedGroup;
