/* E.CIRCUIT knowledge checks. answer is the zero-based option index. */
const QUIZZES = {
  rlc: [
    {question:'What is the primary function of a resistor in a circuit?', options:['Store energy in an electric field','Limit current and dissipate electrical energy as heat','Store energy in a magnetic field','Maintain a fixed electric charge'], answer:1, explanation:'A resistor opposes current and dissipates electrical energy, usually as heat.'},
    {question:'Where does an ideal charged capacitor store energy?', options:['In a magnetic field around a coil','In thermal vibrations','In the electric field between its plates','In mechanical motion'], answer:2, explanation:'A capacitor stores energy in the electric field between its plates.'},
    {question:'Which component stores energy in the magnetic field produced by its current?', options:['Inductor','Resistor','Capacitor','Ideal DC voltage source'], answer:0, explanation:'An inductor stores magnetic energy when current passes through its coil.'},
    {question:'For a fixed ideal capacitor, what happens to capacitive reactance when AC frequency doubles?', options:['It doubles','It quadruples','It stays the same','It becomes half as large'], answer:3, explanation:'X_C = 1/(2πfC). Doubling f at fixed C halves the capacitive reactance.'},
    {question:'In a sinusoidal AC circuit containing an ideal inductor, how are voltage and current related in phase?', options:['Voltage lags current by 90°','Voltage leads current by 90°','Voltage and current are in phase','Voltage and current differ by 180°'], answer:1, explanation:'For an ideal inductor, v = L di/dt; voltage leads sinusoidal current by 90°.'}
  ],
  ohm: [
    {question:'Which equation expresses Ohm’s law for an ohmic conductor under constant physical conditions?', options:['V = I/R','V = R/I','V = IR','V = I + R'], answer:2, explanation:'Ohm’s law relates voltage V, current I and resistance R by V = IR.'},
    {question:'A 4 Ω resistor carries a current of 3 A. What is the voltage across it?', options:['12 V','7 V','4 V','0.75 V'], answer:0, explanation:'V = IR = 3 A × 4 Ω = 12 V.'},
    {question:'A 6 Ω resistor has a voltage of 18 V across it. What current flows through it?', options:['108 A','12 A','6 A','3 A'], answer:3, explanation:'I = V/R = 18 V / 6 Ω = 3 A.'},
    {question:'An ohmic resistor carries 2 A when the voltage is 10 V. What is its resistance?', options:['20 Ω','5 Ω','8 Ω','0.2 Ω'], answer:1, explanation:'R = V/I = 10 V / 2 A = 5 Ω.'},
    {question:'At a fixed voltage, what happens to current through an ohmic resistor if resistance doubles?', options:['It doubles','It remains unchanged','It becomes half as large','It becomes four times as large'], answer:2, explanation:'I = V/R. At fixed V, current is inversely proportional to resistance.'}
  ],
  kirchhoff: [
    {question:'Which conservation principle underlies Kirchhoff’s current law (KCL)?', options:['Conservation of electric charge','Conservation of linear momentum','Conservation of mass','Conservation of angular momentum'], answer:0, explanation:'Charge does not accumulate at an ideal junction, so total incoming current equals total outgoing current.'},
    {question:'At an ideal junction, 5 A enters and 2 A leaves along one branch. How much current leaves along the only other branch?', options:['7 A','2 A','5 A','3 A'], answer:3, explanation:'KCL gives 5 A = 2 A + I, so I = 3 A.'},
    {question:'What is the algebraic sum of voltage changes around a closed loop in a DC resistive circuit?', options:['Equal to the source voltage','Zero','Equal to the total resistance','Equal to the loop current'], answer:1, explanation:'KVL states that the algebraic sum of all voltage rises and drops around a closed loop is zero.'},
    {question:'A single DC loop has a 12 V ideal source and two resistors. The voltage drop across one resistor is 7 V. What is the drop across the other?', options:['19 V','7 V','5 V','12 V'], answer:2, explanation:'Using KVL, 12 V − 7 V − V₂ = 0, hence V₂ = 5 V.'},
    {question:'When traversing a resistor in the direction of conventional current, what is the signed voltage change?', options:['+IR','0','+I/R','−IR'], answer:3, explanation:'The potential decreases along the direction of current through a resistor, so the signed voltage change is −IR.'}
  ]
};

/* CHEMISTRY knowledge checks. */
Object.assign(QUIZZES, {
  "chatelier": [
    {
      "question": "For a reversible reaction at equilibrium, what happens when the concentration of a reactant in solution is increased at constant temperature?",
      "options": [
        "Toward the reactants (reverse reaction)",
        "Toward the products (forward reaction)",
        "No shift occurs",
        "Both directions are favored equally"
      ],
      "answer": 1,
      "explanation": "Adding a reactant lowers the reaction quotient relative to K, so the forward reaction is favored until a new equilibrium is reached."
    },
    {
      "question": "If the forward reaction is exothermic, in which direction does equilibrium shift when temperature increases?",
      "options": [
        "Toward the products",
        "No shift occurs",
        "Toward the reactants",
        "Both directions are favored equally"
      ],
      "answer": 2,
      "explanation": "Heating favors the endothermic direction. For an exothermic forward reaction, this is the reverse direction."
    },
    {
      "question": "For a reversible reaction at equilibrium, what happens when the concentration of a product in solution is increased at constant temperature?",
      "options": [
        "Toward the reactants (reverse reaction)",
        "Toward the products (forward reaction)",
        "No shift occurs",
        "Both directions are favored equally"
      ],
      "answer": 0,
      "explanation": "Adding a product raises the reaction quotient relative to K, so the reverse reaction consumes some of the added product."
    },
    {
      "question": "If the forward reaction is endothermic, in which direction does equilibrium shift when temperature increases?",
      "options": [
        "Toward the reactants",
        "No shift occurs",
        "Toward the products",
        "Both directions are favored equally"
      ],
      "answer": 2,
      "explanation": "The forward reaction absorbs heat. Raising temperature favors this endothermic direction."
    },
    {
      "question": "For an ideal gas reaction with unequal gas mole counts on the two sides, which side is favored when pressure increases by compression at constant temperature?",
      "options": [
        "The side with more moles of gas",
        "The side with fewer moles of gas",
        "The product side regardless of mole count",
        "The reactant side regardless of mole count"
      ],
      "answer": 1,
      "explanation": "Reducing volume increases pressure. Equilibrium shifts toward the side with fewer moles of gas, partially opposing the pressure increase."
    }
  ],
  "equilibrium": [
    {
      "question": "How do the forward and reverse reaction rates compare at chemical equilibrium?",
      "options": [
        "The forward rate is greater",
        "The reverse rate is greater",
        "Both rates are zero",
        "The rates are equal"
      ],
      "answer": 3,
      "explanation": "At dynamic equilibrium the forward and reverse reactions occur at equal, nonzero rates."
    },
    {
      "question": "In a closed system at equilibrium with unchanged conditions, how do reactant and product concentrations change over time?",
      "options": [
        "Both remain constant",
        "Both steadily increase",
        "Both steadily decrease",
        "They must become equal"
      ],
      "answer": 0,
      "explanation": "Equal forward and reverse rates keep the concentrations constant. Their numerical values need not be equal."
    },
    {
      "question": "Do the forward and reverse reactions continue to occur at dynamic equilibrium?",
      "options": [
        "Only the forward reaction continues",
        "Only the reverse reaction continues",
        "Both reactions continue",
        "Both reactions stop"
      ],
      "answer": 2,
      "explanation": "Chemical equilibrium is dynamic: both reactions continue at equal rates."
    },
    {
      "question": "Why do reactant and product concentrations remain constant at chemical equilibrium?",
      "options": [
        "All reactants have been consumed",
        "Forward and reverse reaction rates are equal",
        "The forward reaction has stopped",
        "Reactant and product concentrations are always equal"
      ],
      "answer": 1,
      "explanation": "The forward and reverse reactions balance each other, giving no net change in concentration."
    },
    {
      "question": "Is chemical equilibrium a state in which both the forward and reverse reactions have stopped?",
      "options": [
        "Yes, both reactions have stopped",
        "Yes, only the reverse reaction continues",
        "No, only the forward reaction continues",
        "No, both reactions continue at equal rates"
      ],
      "answer": 3,
      "explanation": "Chemical equilibrium is a dynamic state, not a state of stopped reactions. Both directions continue at the same rate."
    }
  ]
});
