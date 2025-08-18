import React, { useEffect, useRef } from 'react';
import p5 from 'p5';

const PopulationSimulation = () => {
  const canvasRef = useRef(null);
  const simulationRef = useRef(null);

  useEffect(() => {
    // Initialize p5 sketch
    simulationRef.current = new p5(sketch, canvasRef.current);

    // Cleanup on unmount
    return () => {
      if (simulationRef.current) {
        simulationRef.current.remove();
      }
    };
  }, []);

  const sketch = (p) => {
    // Simulation parameters
    let params = {
      maxRadius: 200,
      numRays: 360,
      populationFactor: 2.0,
      baseBirthProb: 0.005,
      birthBoost: 0.1,
      centerDeathRate: 0.005,
      edgeDeathRate: 0.01,
      chainDeathProb: 0.2,
      simulationSpeed: 2,
      paused: false,
    };

    // Simulation state
    let rays = [];
    let population = 0;
    let maxPopulation = 0;
    let minPopulation = 0;
    let deaths = 0;
    let births = 0;
    let currentBirthProb = params.baseBirthProb;

    // Ray class to manage individuals along a radius
    class Ray {
      constructor(angle) {
        this.angle = angle;
        this.head = null;
      }

      addIndividual(radius) {
        const newIndivid = { radius, next: this.head };
        this.head = newIndivid;
        return newIndivid;
      }

      removeIndividual(radius) {
        let current = this.head;
        let prev = null;

        while (current) {
          if (current.radius === radius) {
            if (prev) {
              prev.next = current.next;
            } else {
              this.head = current.next;
            }
            return true;
          }
          prev = current;
          current = current.next;
        }
        return false;
      }
    }

    // Initialize the simulation
    function initializeSimulation() {
      rays = [];
      population = 0;
      deaths = 0;
      births = 0;

      maxPopulation = Math.PI * params.maxRadius * params.maxRadius;

      for (let i = 0; i < params.numRays; i++) {
        const angle = (i * 2 * Math.PI) / params.numRays;
        rays.push(new Ray(angle));
      }

      for (let r = 5; r < params.maxRadius; r += 5) {
        for (let i = 0; i < params.numRays; i += 5) {
          if (Math.random() < 0.7) {
            rays[i].addIndividual(r);
            population++;
          }
        }
      }
    }

    // Calculate death probability based on radius
    function getDeathProbability(radius) {
      const t = radius / params.maxRadius;
      return params.centerDeathRate + t * (params.edgeDeathRate - params.centerDeathRate);
    }

    // Get RGB values based on radius (position)
    function getColorForRadius(radius) {
      const t = radius / params.maxRadius;

      if (t < 0.5) {
        const r = Math.floor(78 + (255 - 78) * (t * 2));
        const g = Math.floor(204 + (255 - 204) * (t * 2));
        const b = Math.floor(163);
        return [r, g, b]; // Return RGB array instead of p.color
      } else {
        const r = 255;
        const g = Math.floor(255 * (1 - (t - 0.5) * 2));
        const b = Math.floor(163 * (1 - (t - 0.5) * 2));
        return [r, g, b];
      }
    }

    p.setup = () => {
      const canvas = p.createCanvas(800, 800);
      canvas.parent(canvasRef.current);
      p.frameRate(30);
      p.colorMode(p.RGB, 255); // Explicitly set color mode to RGB with 255 max value

      initializeSimulation();

      // Setup event listeners with null checks
      const pauseBtn = document.getElementById('pause-btn');
      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          params.paused = !params.paused;
          pauseBtn.textContent = params.paused ? 'Resume' : 'Pause';
        });
      }

      const resetBtn = document.getElementById('reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', initializeSimulation);
      }

      // Parameter controls
      const sliders = [
        'population-factor',
        'birth-base',
        'birth-boost',
        'death-center',
        'death-edge',
        'chain-death',
      ];

      sliders.forEach((sliderId) => {
        const slider = document.getElementById(sliderId);
        if (slider) {
          slider.addEventListener('input', function () {
            const value = parseFloat(this.value);

            switch (sliderId) {
              case 'population-factor':
                params.populationFactor = value;
                document.getElementById('factor-value').textContent = value.toFixed(1);
                minPopulation = maxPopulation / value;
                break;
              case 'birth-base':
                params.baseBirthProb = value / 100;
                document.getElementById('birth-base-value').textContent = value.toFixed(1) + '%';
                break;
              case 'birth-boost':
                params.birthBoost = value / 100;
                document.getElementById('birth-boost-value').textContent = value.toFixed(1) + '%';
                break;
              case 'death-center':
                params.centerDeathRate = value / 100;
                document.getElementById('death-center-value').textContent = value.toFixed(1) + '%';
                break;
              case 'death-edge':
                params.edgeDeathRate = value / 100;
                document.getElementById('death-edge-value').textContent = value.toFixed(1) + '%';
                break;
              case 'chain-death':
                params.chainDeathProb = value / 100;
                document.getElementById('chain-death-value').textContent = value.toFixed(0) + '%';
                break;
            }
          });
        }
      });
    };

    p.draw = () => {
      if (params.paused) return;

      for (let i = 0; i < params.simulationSpeed; i++) {
        updateSimulation();
      }

      // Update DOM elements
      const populationEl = document.getElementById('population');
      if (populationEl) populationEl.textContent = population;

      const birthRateEl = document.getElementById('birth-rate');
      if (birthRateEl) birthRateEl.textContent = (currentBirthProb * 100).toFixed(1) + '%';

      const deathsEl = document.getElementById('deaths');
      if (deathsEl) deathsEl.textContent = deaths;

      const birthsEl = document.getElementById('births');
      if (birthsEl) birthsEl.textContent = births;

      p.background(10, 15, 30);
      p.translate(p.width / 2, p.height / 2);

      p.noFill();
      p.stroke(40, 50, 80);
      for (let r = 50; r < params.maxRadius; r += 50) {
        p.ellipse(0, 0, r * 2);
      }

      p.noStroke();
      for (let ray of rays) {
        let current = ray.head;
        while (current) {
          const x = current.radius * p.cos(ray.angle);
          const y = current.radius * p.sin(ray.angle);

          const [r, g, b] = getColorForRadius(current.radius); // Use RGB array
          p.fill(r, g, b); // Set fill directly
          p.ellipse(x, y, 3, 3);

          current = current.next;
        }
      }

      p.fill(78, 204, 163);
      p.ellipse(0, 0, 10, 10);

      p.push();
      p.resetMatrix();
      p.fill(200);
      p.textSize(14);
      p.textAlign(p.LEFT);
      p.text(`Max Population: ${Math.floor(maxPopulation)}`, 20, p.height - 60);
      p.text(`Min Population: ${Math.floor(minPopulation)}`, 20, p.height - 40);
      p.text(`Population Factor: ${params.populationFactor.toFixed(1)}`, 20, p.height - 20);
      p.pop();
    };

    function updateSimulation() {
      if (population < minPopulation * 1.1) {
        currentBirthProb = params.baseBirthProb + params.birthBoost;
      } else {
        currentBirthProb = params.baseBirthProb;
      }

      if (population < minPopulation || population > maxPopulation * 0.95) {
        params.populationFactor = Math.min(5, Math.max(1.5, params.populationFactor * (0.95 + Math.random() * 0.1)));
        minPopulation = maxPopulation / params.populationFactor;
      }

      for (let ray of rays) {
        let current = ray.head;
        let prev = null;
        let chainReaction = false;

        while (current) {
          const deathProb = getDeathProbability(current.radius);
          const effectiveDeathProb = chainReaction ? Math.min(0.95, deathProb + params.chainDeathProb) : deathProb;

          if (Math.random() < effectiveDeathProb) {
            if (prev) {
              prev.next = current.next;
            } else {
              ray.head = current.next;
            }

            population--;
            deaths++;
            chainReaction = Math.random() < params.chainDeathProb;
            current = current.next;
          } else {
            chainReaction = false;
            prev = current;
            current = current.next;
          }
        }
      }

      for (let ray of rays) {
        if (Math.random() < currentBirthProb) {
          let newRadius;

          if (!ray.head) {
            newRadius = 5 + Math.random() * 15;
          } else {
            newRadius = ray.head.radius + 1 + Math.random() * 3;
          }

          if (newRadius < params.maxRadius) {
            ray.addIndividual(newRadius);
            population++;
            births++;
          }
        }
      }
    }
  };

  return (
    <div className="app-content">
      <div className="element container">
        <h1>Population Circle Simulation</h1>
        <p className="subtitle">Individuals live on concentric circles with survival rates based on distance from center</p>

        <div ref={canvasRef} id="canvas-container"></div>

        <div className="button-group">
          <button id="pause-btn" className="element">
            Pause
          </button>
          <button id="reset-btn" className="element">
            Reset Simulation
          </button>
        </div>

        <div className="stats">
          <div className="element stat-card">
            <h3>Population</h3>
            <div id="population" className="stat-value">
              0
            </div>
          </div>
          <div className="element stat-card">
            <h3>Birth Rate</h3>
            <div id="birth-rate" className="stat-value">
              0%
            </div>
          </div>
          <div className="element stat-card">
            <h3>Deaths</h3>
            <div id="deaths" className="stat-value">
              0
            </div>
          </div>
          <div className="element stat-card">
            <h3>Births</h3>
            <div id="births" className="stat-value">
              0
            </div>
          </div>
        </div>

        <div className="controls">
          <div className="element control-group">
            <h3>Population Control</h3>
            <label>
              Max Population Factor: <span id="factor-value">2.0</span>
            </label>
            <input type="range" id="population-factor" min="1.5" max="5" step="0.1" defaultValue="2" />

            <label>
              Birth Rate Base: <span id="birth-base-value">0.5%</span>
            </label>
            <input type="range" id="birth-base" min="0.1" max="2" step="0.1" defaultValue="0.5" />

            <label>
              Birth Boost: <span id="birth-boost-value">4%</span>
            </label>
            <input type="range" id="birth-boost" min="1" max="10" step="0.5" defaultValue="4" />
          </div>

          <div className="element control-group">
            <h3>Death Probability</h3>
            <label>
              Center Death Rate: <span id="death-center-value">0.5%</span>
            </label>
            <input type="range" id="death-center" min="0.1" max="5" step="0.1" defaultValue="0.5" />

            <label>
              Edge Death Rate: <span id="death-edge-value">5%</span>
            </label>
            <input type="range" id="death-edge" min="1" max="20" step="0.5" defaultValue="5" />

            <label>
              Chain Death Chance: <span id="chain-death-value">40%</span>
            </label>
            <input type="range" id="chain-death" min="0" max="100" step="5" defaultValue="40" />
          </div>
        </div>

        <div className="color-key">
          <div className="color-item">
            <div className="color-box" style={{ background: '#4ecca3' }}></div>
            <span>Center (High Survival)</span>
          </div>
          <div className="color-item">
            <div className="color-box" style={{ background: '#f8f8f8' }}></div>
            <span>Middle</span>
          </div>
          <div className="color-item">
            <div className="color-box" style={{ background: '#f05945' }}></div>
            <span>Edge (High Mortality)</span>
          </div>
        </div>

        <div className="element explanation">
          <h2>How the Simulation Works</h2>
          <ul>
            <li>Individuals (pixels) live on concentric circles around the center</li>
            <li>Survival depends on distance from center: Center = Safer, Edge = Riskier</li>
            <li>Birth probability increases when population falls below a threshold</li>
            <li>When an individual dies, there's a chance the next individual on the same ray will also die (chain reaction)</li>
            <li>Population is controlled by a factor that adjusts min/max population thresholds</li>
            <li>Each circle represents a "ray" of individuals linked together</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PopulationSimulation;