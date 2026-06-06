'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const sections = [
  {
    title: 'Real-Time Path Planning with Obstacle Avoidance',
    content:
      "I leveraged MoveIt's Python API to define the robot's target positions and generate paths that avoided obstacles in the environment. The robot would take in a 3D target pose (via set_pose_target()), and MoveIt would plan a smooth, collision-free path to that pose using its built-in planners. If the environment changed mid-task (say, a box got in the way), MoveIt automatically recalculated a new path.",
    number: '01',
  },
  {
    title: 'Inverse Kinematics & Joint Control',
    content:
      "Once the best path was planned, MoveIt's inverse kinematics solver figured out how each of the 6 joints needed to move to hit those points. The system sent those joint trajectories through ROS's follow_joint_trajectory controller, which allowed for smooth movements. I monitored everything live using joint state feedback so the robot could adjust if something went slightly off in real time.",
    number: '02',
  },
  {
    title: 'Simulation & Testing in Gazebo',
    content:
      'For early tests, we used MATLAB to prototype basic movement for simple box shapes. But once we needed to simulate a real factory — with machines, shelves, and tight spaces — we brought everything into Gazebo. We imported custom STL files to model realistic environments and combined that with RViz to visualize the robot\'s movement in 3D. It helped us debug everything from path collisions to awkward joint angles before ever touching hardware.',
    number: '03',
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      {/* Navigation */}
      <nav className="fixed top-0 z-40 w-full border-b border-border/50 backdrop-blur-md bg-background/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="text-2xl font-bold text-accent">ROBOTICS</div>
            <div className="hidden sm:flex items-center gap-8">
              <a href="#overview" className="text-sm text-muted-foreground hover:text-foreground transition">
                Overview
              </a>
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">
                Features
              </a>
              <a href="#hardware" className="text-sm text-muted-foreground hover:text-foreground transition">
                Hardware
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 sm:pt-48 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 z-10">
              <div className="space-y-4">
                <p className="text-sm font-mono text-accent tracking-widest uppercase">
                  Advanced Robotics & AI
                </p>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-pretty text-foreground">
                  Deploy IoT Devices with{' '}
                  <span className="text-accent">Intelligent Robotics</span>
                </h1>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                A comprehensive robotics system designed for deploying IoT devices in challenging environments. Built with real-time path planning, inverse kinematics control, and advanced Gazebo simulation for optimized autonomous navigation.
              </p>

            </div>

            {/* Right Image */}
            <div className="relative h-96 sm:h-[500px] rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-transparent z-10" />
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-NWFDyTnGDe9xnf6D5Y15uhm9XEIsLg.png"
                alt="Robotic arm CAD model"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Scroll Indicator */}
      <div className="flex justify-center animate-bounce pb-8">
        <ChevronDown className="w-6 h-6 text-accent" />
      </div>

      {/* Video Section */}
      <section id="overview" className="py-24 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Simulation in Action
            </h2>
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden border border-border/50 shadow-2xl aspect-video bg-black">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent z-10" />
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              controls
              autoPlay
              muted
              loop
            >
              <source
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/simulation_video-edhdK3vdKkQxErHb3MZCFvVRuLDIeg.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-center">
            Key Technologies
          </h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-16">
            Leveraging cutting-edge frameworks and simulation tools
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🤖',
                title: 'MoveIt Framework',
                description:
                  'Collision-free path planning using set_pose_target() and RRT-based planners with automatic re-planning on environmental changes',
              },
              {
                icon: '🧠',
                title: 'Reinforcement Learning',
                description:
                  'RL algorithms optimized for real-world IoT deployment and autonomous navigation in hard-to-access areas',
              },
              {
                icon: '🎯',
                title: 'Inverse Kinematics & Control',
                description:
                  '6-joint trajectory solver with follow_joint_trajectory controller and real-time state feedback adjustment',
              },
              {
                icon: '🌐',
                title: 'ROS Integration',
                description:
                  'Complete ROS middleware stack for joint state monitoring, trajectory execution, and dynamic control loops',
              },
              {
                icon: '🔬',
                title: 'Gazebo Simulation',
                description:
                  'Factory-realistic physics simulation with custom STL environment models and collision detection validation',
              },
              {
                icon: '📊',
                title: 'RViz Visualization',
                description:
                  '3D debugging and visualization of collision avoidance, joint angles, and trajectory planning in real-time',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-xl border border-border/50 bg-card/30 hover:bg-card/60 hover:border-accent/50 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Details Section */}
      <section id="features" className="py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Tabs */}
            <div className="space-y-4">
              {sections.map((section, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSection(idx)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                    activeSection === idx
                      ? 'border-accent bg-accent/10'
                      : 'border-border/50 bg-card/20 hover:border-border'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-accent font-mono text-sm font-bold">
                      {section.number}
                    </span>
                    <h3 className="font-bold text-foreground text-sm leading-tight">
                      {section.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="lg:col-span-2">
              <div className="rounded-xl border border-accent/50 bg-gradient-to-br from-accent/5 to-transparent p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-4xl font-bold text-accent/30">
                    {sections[activeSection].number}
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      {sections[activeSection].title}
                    </h3>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {sections[activeSection].content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware Showcase */}
      <section id="hardware" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Hardware Setup
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Custom-built robotic arm with 6 degrees of freedom, servo motors, and precision control systems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="rounded-xl overflow-hidden border border-border/50 shadow-xl h-96">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5GwhD7iRA9ZNwyCoUb3crsCgI8CeVh.png"
                alt="Robotic arm hardware setup"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-accent mb-2">Custom 6-DOF Robotic Arm</h3>
                <p className="text-muted-foreground">
                  Custom-engineered with high-precision servo motors and mechanical components. Achieves 0.5° joint accuracy through advanced control systems and real-time feedback mechanisms.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-accent mb-2">Real-Time ROS Control Stack</h3>
                <p className="text-muted-foreground">
                  Full ROS integration with joint state feedback, follow_joint_trajectory control, and MoveIt inverse kinematics solver for smooth, collision-free trajectories.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-accent mb-2">Hard-to-Access IoT Deployment</h3>
                <p className="text-muted-foreground">
                  Purpose-built for autonomous navigation in challenging environments. Combines reinforcement learning optimization with validated Gazebo simulation for reliable real-world deployment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-24 bg-card/50 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center">
            Performance Metrics
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent">
              <div className="text-5xl font-bold text-accent mb-2">6</div>
              <p className="text-muted-foreground">Degrees of Freedom</p>
              <p className="text-sm text-muted-foreground mt-2">Full spatial manipulation capability</p>
            </div>
            
            <div className="text-center p-8 rounded-xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent">
              <div className="text-5xl font-bold text-accent mb-2">500ms</div>
              <p className="text-muted-foreground">Path Planning Speed</p>
              <p className="text-sm text-muted-foreground mt-2">Real-time obstacle avoidance</p>
            </div>
            
            <div className="text-center p-8 rounded-xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent">
              <div className="text-5xl font-bold text-accent mb-2">0.5°</div>
              <p className="text-muted-foreground">Joint Accuracy</p>
              <p className="text-sm text-muted-foreground mt-2">Precision servo control</p>
            </div>
            
            <div className="text-center p-8 rounded-xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent">
              <div className="text-5xl font-bold text-accent mb-2">50Hz</div>
              <p className="text-muted-foreground">Control Frequency</p>
              <p className="text-sm text-muted-foreground mt-2">Real-time feedback loop</p>
            </div>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4">
          <a
            href="https://www.linkedin.com/in/sriramnat/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition font-medium"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            Connect on LinkedIn
          </a>
          <p className="text-muted-foreground text-sm text-center">
            © 2025 Advanced Robotics Project. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
