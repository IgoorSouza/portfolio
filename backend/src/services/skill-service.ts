import ConflictException from "../exceptions/conflict-exception";
import * as skillRepository from "../repositories/skill-repository";
import { Skill } from "../types/skill";

export async function getSkills() {
  return await skillRepository.findAll();
}

export async function getSkillByName(name: string) {
  return await skillRepository.findByName(name);
}

export async function createSkill(skillData: Skill) {
  const existingSkill = await skillRepository.findByName(skillData.name);

  if (existingSkill) {
    throw new ConflictException(
      `Skill with name ${skillData.name} already exists.`
    );
  }

  return await skillRepository.create(skillData);
}

export async function removeSkill(id: string) {
  return await skillRepository.remove(id)
}
