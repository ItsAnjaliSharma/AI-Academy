import { ACADEMY_MODULES } from './roadmap';
import { MODULE_1_PART_A } from './module1PartA';
import { MODULE_1_PART_B, MODULE_1_REVISION_TESTS } from './module1PartB';
import { MODULE_1_PART_C } from './module1PartC';
import { MODULE_BRIDGE_TOPICS } from './moduleBridges';
import { ACADEMY_PROJECTS } from './projectsLibrary';
import { AcademyTopic } from '../types/academy';

export { ACADEMY_MODULES, ACADEMY_PROJECTS, MODULE_1_REVISION_TESTS };

export const ACADEMY_TOPICS: AcademyTopic[] = [
  ...MODULE_1_PART_A,
  ...MODULE_1_PART_B,
  ...MODULE_1_PART_C,
  ...MODULE_BRIDGE_TOPICS,
];
