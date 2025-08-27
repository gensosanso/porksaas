interface Animal {
  id: string;
  name: string;
  sex: "male" | "female";
  birthDate: Date;
  weight: number;
  enclosureId?: string;
  enclosureName?: string;
  fatherId?: string;
  motherId?: string;
  status:
    | "healthy"
    | "sick"
    | "pregnant"
    | "deceased"
    | "quarantine"
    | "treatment";
  lastBreedingDate?: Date;
  pregnancyDate?: Date;
  geneticScore?: number;
  healthScore?: number;
  vaccinationStatus: "up-to-date" | "overdue" | "partial" | "none";
  currentTreatment?: string;
}

interface BreedingPair {
  id: string;
  femaleId: string;
  femaleName: string;
  femaleAge: number;
  maleId: string;
  maleName: string;
  maleAge: number;
  compatibilityScore: number;
  expectedPiglets: number;
  expectedBirthDate: Date;
  relationRisk: "none" | "low" | "medium" | "high";
  healthStatus: "optimal" | "good" | "fair" | "poor";
}

interface BreedingCriteria {
  minAge: number; // in months
  maxAge: number; // in months
  minHealthScore: number;
  minGeneticScore: number;
  maxRelationDistance: number;
  breedingCooldownDays: number;
  pregnancyDurationDays: number;
}

class BreedingAlgorithm {
  private criteria: BreedingCriteria = {
    minAge: 6, // 6 months minimum
    maxAge: 60, // 5 years maximum
    minHealthScore: 0.6,
    minGeneticScore: 0.5,
    maxRelationDistance: 2, // No closer than grandparents
    breedingCooldownDays: 120, // 4 months between breedings
    pregnancyDurationDays: 114, // ~3.8 months gestation
  };

  /**
   * Calculate age in months from birth date
   */
  private calculateAgeInMonths(birthDate: Date): number {
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - birthDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.floor(diffDays / 30);
  }

  /**
   * Check if animal is eligible for breeding
   */
  private isEligibleForBreeding(animal: Animal): boolean {
    const age = this.calculateAgeInMonths(animal.birthDate);

    // Basic eligibility checks
    if (age < this.criteria.minAge || age > this.criteria.maxAge) return false;
    if (animal.status !== "healthy") return false;
    if (animal.healthScore && animal.healthScore < this.criteria.minHealthScore)
      return false;
    if (
      animal.geneticScore &&
      animal.geneticScore < this.criteria.minGeneticScore
    )
      return false;
    if (
      animal.vaccinationStatus === "overdue" ||
      animal.vaccinationStatus === "none"
    )
      return false;
    if (animal.currentTreatment) return false;

    // Female-specific checks
    if (animal.sex === "female") {
      // Note: pregnant status is already excluded by the "healthy" check above

      // Check breeding cooldown
      if (animal.lastBreedingDate) {
        const daysSinceLastBreeding = Math.floor(
          (Date.now() - animal.lastBreedingDate.getTime()) /
            (1000 * 60 * 60 * 24),
        );
        if (daysSinceLastBreeding < this.criteria.breedingCooldownDays)
          return false;
      }
    }

    return true;
  }

  /**
   * Calculate genetic relationship distance between two animals
   */
  private calculateRelationDistance(
    animal1: Animal,
    animal2: Animal,
    allAnimals: Animal[],
  ): number {
    // Create a map for quick animal lookup
    const animalMap = new Map(allAnimals.map((a) => [a.id, a]));

    // Get all ancestors for both animals up to a certain depth
    const getAncestors = (animal: Animal, depth: number = 3): Set<string> => {
      const ancestors = new Set<string>();

      const addAncestors = (currentAnimal: Animal, currentDepth: number) => {
        if (currentDepth <= 0) return;

        if (currentAnimal.fatherId) {
          ancestors.add(currentAnimal.fatherId);
          const father = animalMap.get(currentAnimal.fatherId);
          if (father) addAncestors(father, currentDepth - 1);
        }

        if (currentAnimal.motherId) {
          ancestors.add(currentAnimal.motherId);
          const mother = animalMap.get(currentAnimal.motherId);
          if (mother) addAncestors(mother, currentDepth - 1);
        }
      };

      addAncestors(animal, depth);
      return ancestors;
    };

    const ancestors1 = getAncestors(animal1);
    const ancestors2 = getAncestors(animal2);

    // Check for common ancestors
    const commonAncestors = new Set(
      [...ancestors1].filter((x) => ancestors2.has(x)),
    );

    if (commonAncestors.size === 0) return Infinity; // No relation

    // Calculate minimum relation distance
    let minDistance = Infinity;

    for (const commonAncestor of commonAncestors) {
      // Simple distance calculation - in a real system this would be more sophisticated
      if (
        animal1.fatherId === commonAncestor ||
        animal1.motherId === commonAncestor
      ) {
        if (
          animal2.fatherId === commonAncestor ||
          animal2.motherId === commonAncestor
        ) {
          minDistance = Math.min(minDistance, 1); // Siblings
        } else {
          minDistance = Math.min(minDistance, 2); // Parent-grandchild or uncle-niece
        }
      } else {
        minDistance = Math.min(minDistance, 3); // Cousins or more distant
      }
    }

    return minDistance;
  }

  /**
   * Calculate genetic compatibility score
   */
  private calculateGeneticCompatibility(
    male: Animal,
    female: Animal,
    allAnimals: Animal[],
  ): number {
    let score = 0.5; // Base score

    // Genetic diversity bonus
    const maleGenetic = male.geneticScore || 0.7;
    const femaleGenetic = female.geneticScore || 0.7;
    const geneticAverage = (maleGenetic + femaleGenetic) / 2;
    score += geneticAverage * 0.3;

    // Age compatibility
    const maleAge = this.calculateAgeInMonths(male.birthDate);
    const femaleAge = this.calculateAgeInMonths(female.birthDate);
    const ageDifference = Math.abs(maleAge - femaleAge);

    if (ageDifference <= 6)
      score += 0.1; // Similar age bonus
    else if (ageDifference > 24) score -= 0.1; // Large age gap penalty

    // Weight compatibility
    const weightRatio =
      Math.min(male.weight, female.weight) /
      Math.max(male.weight, female.weight);
    if (weightRatio > 0.8) score += 0.05; // Similar size bonus

    // Relation penalty
    const relationDistance = this.calculateRelationDistance(
      male,
      female,
      allAnimals,
    );
    if (relationDistance === 1)
      score -= 0.4; // Siblings - heavy penalty
    else if (relationDistance === 2)
      score -= 0.2; // Close relatives - moderate penalty
    else if (relationDistance === 3) score -= 0.1; // Cousins - light penalty

    return Math.max(0, Math.min(1, score));
  }

  /**
   * Calculate health compatibility
   */
  private calculateHealthCompatibility(
    male: Animal,
    female: Animal,
  ): "optimal" | "good" | "fair" | "poor" {
    const maleHealth = male.healthScore || 0.7;
    const femaleHealth = female.healthScore || 0.7;
    const averageHealth = (maleHealth + femaleHealth) / 2;

    if (averageHealth >= 0.9) return "optimal";
    if (averageHealth >= 0.8) return "good";
    if (averageHealth >= 0.7) return "fair";
    return "poor";
  }

  /**
   * Estimate expected litter size
   */
  private estimateLitterSize(female: Animal): number {
    const age = this.calculateAgeInMonths(female.birthDate);
    const healthScore = female.healthScore || 0.7;
    const geneticScore = female.geneticScore || 0.7;

    // Base litter size
    let baseLitter = 8;

    // Age factor
    if (age < 12)
      baseLitter -= 1; // Young sows have smaller litters
    else if (age > 36)
      baseLitter -= 2; // Older sows have smaller litters
    else if (age >= 12 && age <= 24) baseLitter += 1; // Prime age bonus

    // Health factor
    baseLitter += Math.floor((healthScore - 0.7) * 10);

    // Genetic factor
    baseLitter += Math.floor((geneticScore - 0.7) * 5);

    // Add some randomness
    const randomFactor = Math.random() * 0.4 - 0.2; // ±20%
    baseLitter = Math.floor(baseLitter * (1 + randomFactor));

    return Math.max(4, Math.min(14, baseLitter)); // Clamp between 4-14
  }

  /**
   * Determine relation risk level
   */
  private getRelationRisk(
    relationDistance: number,
  ): "none" | "low" | "medium" | "high" {
    if (relationDistance === Infinity) return "none";
    if (relationDistance >= 4) return "none";
    if (relationDistance === 3) return "low";
    if (relationDistance === 2) return "medium";
    return "high";
  }

  /**
   * Generate breeding suggestions
   */
  public generateBreedingSuggestions(
    animals: Animal[],
    maxSuggestions: number = 10,
  ): BreedingPair[] {
    const eligibleMales = animals.filter(
      (a) => a.sex === "male" && this.isEligibleForBreeding(a),
    );
    const eligibleFemales = animals.filter(
      (a) => a.sex === "female" && this.isEligibleForBreeding(a),
    );

    const suggestions: BreedingPair[] = [];

    // Generate all possible pairs
    for (const female of eligibleFemales) {
      for (const male of eligibleMales) {
        const relationDistance = this.calculateRelationDistance(
          male,
          female,
          animals,
        );

        // Skip if too closely related
        if (relationDistance < this.criteria.maxRelationDistance) continue;

        const compatibilityScore = this.calculateGeneticCompatibility(
          male,
          female,
          animals,
        );
        const healthStatus = this.calculateHealthCompatibility(male, female);
        const expectedPiglets = this.estimateLitterSize(female);
        const relationRisk = this.getRelationRisk(relationDistance);

        const suggestion: BreedingPair = {
          id: `${female.id}-${male.id}`,
          femaleId: female.id,
          femaleName: female.name,
          femaleAge: this.calculateAgeInMonths(female.birthDate),
          maleId: male.id,
          maleName: male.name,
          maleAge: this.calculateAgeInMonths(male.birthDate),
          compatibilityScore,
          expectedPiglets,
          expectedBirthDate: new Date(
            Date.now() +
              this.criteria.pregnancyDurationDays * 24 * 60 * 60 * 1000,
          ),
          relationRisk,
          healthStatus,
        };

        suggestions.push(suggestion);
      }
    }

    // Sort by compatibility score (descending) and return top suggestions
    return suggestions
      .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
      .slice(0, maxSuggestions);
  }

  /**
   * Validate a specific breeding pair
   */
  public validateBreedingPair(
    maleId: string,
    femaleId: string,
    animals: Animal[],
  ): {
    isValid: boolean;
    reasons: string[];
    warnings: string[];
  } {
    const male = animals.find((a) => a.id === maleId);
    const female = animals.find((a) => a.id === femaleId);

    const reasons: string[] = [];
    const warnings: string[] = [];

    if (!male || !female) {
      reasons.push("One or both animals not found");
      return { isValid: false, reasons, warnings };
    }

    if (male.sex !== "male" || female.sex !== "female") {
      reasons.push("Invalid sex combination");
    }

    if (!this.isEligibleForBreeding(male)) {
      reasons.push(`${male.name} is not eligible for breeding`);
    }

    if (!this.isEligibleForBreeding(female)) {
      reasons.push(`${female.name} is not eligible for breeding`);
    }

    const relationDistance = this.calculateRelationDistance(
      male,
      female,
      animals,
    );
    if (relationDistance < this.criteria.maxRelationDistance) {
      reasons.push("Animals are too closely related");
    } else if (relationDistance === 2) {
      warnings.push(
        "Animals are moderately related - monitor offspring closely",
      );
    }

    const compatibilityScore = this.calculateGeneticCompatibility(
      male,
      female,
      animals,
    );
    if (compatibilityScore < 0.6) {
      warnings.push("Low genetic compatibility score");
    }

    const healthStatus = this.calculateHealthCompatibility(male, female);
    if (healthStatus === "poor" || healthStatus === "fair") {
      warnings.push("Suboptimal health compatibility");
    }

    return {
      isValid: reasons.length === 0,
      reasons,
      warnings,
    };
  }

  /**
   * Update breeding criteria
   */
  public updateCriteria(newCriteria: Partial<BreedingCriteria>): void {
    this.criteria = { ...this.criteria, ...newCriteria };
  }

  /**
   * Get current breeding criteria
   */
  public getCriteria(): BreedingCriteria {
    return { ...this.criteria };
  }
}

export default BreedingAlgorithm;
export type { Animal, BreedingPair, BreedingCriteria };
