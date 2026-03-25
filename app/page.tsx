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
                Exploring how robotics can be deployed in hard-to-access areas using reinforcement learning algorithms to optimize AI-driven navigation and expand real-world applications.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition">
                  Explore Project
                </button>
                <button className="px-8 py-3 border border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition">
                  View Demo
                </button>
              </div>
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
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Watch the robotic arm navigate complex environments with intelligent path planning
            </p>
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
                  'Professional path planning and manipulation capabilities for complex robotic tasks',
              },
              {
                icon: '🧠',
                title: 'Reinforcement Learning',
                description:
                  'RL algorithms optimized for real-world interactions and autonomous decision-making',
              },
              {
                icon: '🎯',
                title: 'Inverse Kinematics',
                description:
                  '6-DOF joint control with real-time feedback and dynamic path adjustment',
              },
              {
                icon: '🌐',
                title: 'ROS Integration',
                description:
                  'Complete middleware integration for joint trajectory control and monitoring',
              },
              {
                icon: '🔬',
                title: 'Gazebo Simulation',
                description:
                  'Realistic physics-based simulation with custom STL environment modeling',
              },
              {
                icon: '📊',
                title: 'RViz Visualization',
                description:
                  '3D visualization and debugging of robot movements and collision detection',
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
                <h3 className="text-xl font-bold text-accent mb-2">6-DOF Robotic Arm</h3>
                <p className="text-muted-foreground">
                  Custom-designed and built with high-precision servo motors and mechanical components for accurate positioning and movement.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-accent mb-2">Advanced Control Systems</h3>
                <p className="text-muted-foreground">
                  Integrated with ROS for real-time joint feedback, trajectory planning, and dynamic obstacle avoidance.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-accent mb-2">IoT Deployment Ready</h3>
                <p className="text-muted-foreground">
                  Designed for deployment in hard-to-access areas with autonomous navigation and adaptive learning capabilities.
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
              <div className="text-5xl font-bold text-accent mb-2">±0.5°</div>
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

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-accent/20 via-transparent to-accent/10 border-t border-accent/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Ready to explore advanced robotics?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover how AI and robotics are revolutionizing automation and IoT deployment
          </p>
          <button className="px-10 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition text-lg">
            Get Started
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <p className="text-muted-foreground text-sm">
              © 2025 Advanced Robotics Project. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="text-muted-foreground hover:text-accent transition text-sm">
                GitHub
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition text-sm">
                Documentation
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition text-sm">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
