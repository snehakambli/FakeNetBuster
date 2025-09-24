// src/FakeNetBusterLogo.js
import React from 'react';

export function FakeNetBusterLogo({ className = "w-16 h-16" }) {
  return (
    <div className={`${className} relative`}>
      <svg viewBox="0 0 80 80" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Outer rotating ring */}
        <circle cx="40" cy="40" r="38" fill="none" stroke="url(#outerRing)" strokeWidth="1" opacity="0.6">
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from="0 40 40"
            to="360 40 40"
            dur="20s"
            repeatCount="indefinite"
          />
        </circle>
        
        {/* Hexagonal shield structure */}
        <polygon
          points="40,8 56,18 56,32 40,42 24,32 24,18"
          fill="url(#hexShield)"
          stroke="url(#hexStroke)"
          strokeWidth="2"
          opacity="0.9"
        />
        
        {/* Inner rotating neural network */}
        <g opacity="0.8">
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from="0 40 40"
            to="-360 40 40"
            dur="15s"
            repeatCount="indefinite"
          />
          
          {/* Neural network nodes */}
          <circle cx="32" cy="22" r="1.5" fill="url(#nodeGradient)" />
          <circle cx="48" cy="22" r="1.5" fill="url(#nodeGradient)" />
          <circle cx="28" cy="30" r="1.5" fill="url(#nodeGradient)" />
          <circle cx="40" cy="25" r="2" fill="url(#centralNode)" />
          <circle cx="52" cy="30" r="1.5" fill="url(#nodeGradient)" />
          <circle cx="35" cy="35" r="1.5" fill="url(#nodeGradient)" />
          <circle cx="45" cy="35" r="1.5" fill="url(#nodeGradient)" />
          
          {/* Neural connections */}
          <line x1="32" y1="22" x2="40" y2="25" stroke="url(#connectionGlow)" strokeWidth="1" opacity="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
          </line>
          <line x1="48" y1="22" x2="40" y2="25" stroke="url(#connectionGlow)" strokeWidth="1" opacity="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" repeatCount="indefinite" />
          </line>
          <line x1="40" y1="25" x2="35" y2="35" stroke="url(#connectionGlow)" strokeWidth="1" opacity="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite" />
          </line>
          <line x1="40" y1="25" x2="45" y2="35" stroke="url(#connectionGlow)" strokeWidth="1" opacity="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" repeatCount="indefinite" />
          </line>
        </g>
        
        {/* Central AI eye with iris animation */}
        <g transform="translate(40, 40)">
          <circle r="12" fill="url(#eyeBase)" opacity="0.9" />
          <circle r="8" fill="url(#irisGradient)" opacity="0.8">
            <animateTransform
              attributeName="transform"
              type="scale"
              values="0.8;1.2;0.8"
              dur="4s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="4" fill="url(#pupilGradient)" />
          <circle r="2" fill="#ffffff" opacity="0.9" />
          <circle cx="1" cy="-1" r="0.5" fill="#ffffff" />
        </g>
        
        {/* Scanning beam effect */}
        <g opacity="0.7">
          <path d="M 15 25 Q 40 15 65 25" fill="none" stroke="url(#scanBeam)" strokeWidth="2">
            <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,30; 0,0"
              dur="3s"
              repeatCount="indefinite"
            />
          </path>
        </g>
        
        {/* Data stream particles */}
        <g opacity="0.6">
          {Array.from({length: 8}).map((_, i) => (
            <g key={i}>
              <circle r="1" fill="url(#dataParticle)">
                <animateMotion dur="4s" repeatCount="indefinite">
                  <path d={`M ${15 + i * 6} 60 Q 40 ${50 + i * 2} ${65 - i * 6} 60`} />
                </animateMotion>
                <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" />
              </circle>
            </g>
          ))}
        </g>
        
        {/* Holographic projection lines */}
        <g opacity="0.4">
          <line x1="10" y1="65" x2="70" y2="65" stroke="url(#holoLine)" strokeWidth="1">
            <animate attributeName="opacity" values="0.2;0.8;0.2" dur="5s" repeatCount="indefinite" />
          </line>
          <line x1="12" y1="68" x2="68" y2="68" stroke="url(#holoLine)" strokeWidth="1">
            <animate attributeName="opacity" values="0.2;0.8;0.2" dur="5.5s" repeatCount="indefinite" />
          </line>
          <line x1="14" y1="71" x2="66" y2="71" stroke="url(#holoLine)" strokeWidth="0.5">
            <animate attributeName="opacity" values="0.2;0.8;0.2" dur="6s" repeatCount="indefinite" />
          </line>
        </g>
        
        {/* Threat detection indicator */}
        <g transform="translate(60, 20)">
          <circle r="6" fill="url(#threatGradient)" opacity="0.9">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
          </circle>
          <path d="M-2,-1 L2,-1 L1,2 L-1,2 Z" fill="#ffffff" />
          <circle r="0.5" cy="2.5" fill="#ffffff" />
        </g>
        
        {/* Digital DNA helix */}
        <g opacity="0.5">
          <path d="M 20 15 Q 25 20 20 25 Q 15 30 20 35" fill="none" stroke="url(#dnaStrand)" strokeWidth="1">
            <animate attributeName="stroke-dasharray" values="0,10;10,0;0,10" dur="3s" repeatCount="indefinite" />
          </path>
          <path d="M 60 15 Q 55 20 60 25 Q 65 30 60 35" fill="none" stroke="url(#dnaStrand)" strokeWidth="1">
            <animate attributeName="stroke-dasharray" values="10,0;0,10;10,0" dur="3s" repeatCount="indefinite" />
          </path>
        </g>
        
        <defs>
          {/* Enhanced gradient definitions */}
          <linearGradient id="outerRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="25%" stopColor="#8b5cf6" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#f59e0b" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
          </linearGradient>
          
          <linearGradient id="hexShield" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
          </linearGradient>
          
          <linearGradient id="hexStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          
          <radialGradient id="nodeGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </radialGradient>
          
          <radialGradient id="centralNode" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ef4444" />
          </radialGradient>
          
          <linearGradient id="connectionGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          
          <radialGradient id="eyeBase" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="70%" stopColor="#06b6d4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
          </radialGradient>
          
          <radialGradient id="irisGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.7" />
          </radialGradient>
          
          <radialGradient id="pupilGradient" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
          
          <linearGradient id="scanBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="1" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          
          <radialGradient id="dataParticle" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#06b6d4" />
          </radialGradient>
          
          <linearGradient id="holoLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
          </linearGradient>
          
          <radialGradient id="threatGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ef4444" />
          </radialGradient>
          
          <linearGradient id="dnaStrand" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
