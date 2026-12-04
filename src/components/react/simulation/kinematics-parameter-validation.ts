import type { GLBParameters } from "../../../physics/models/mechanics/glb-contract";
import type { GLBBParameters } from "../../../physics/models/mechanics/glbb-contract";
import { validateGLBInput } from "../../../physics/models/mechanics/validate-glb-input";
import type {
  GLBInputField,
  GLBInputIssueCode,
} from "../../../physics/models/mechanics/validate-glb-input";
import { validateGLBBInput } from "../../../physics/models/mechanics/validate-glbb-input";
import type {
  GLBBInputField,
  GLBBInputIssueCode,
} from "../../../physics/models/mechanics/validate-glbb-input";

export type KinematicsParameterModel = "glb" | "glbb";

export interface KinematicsParameterDraft {
  readonly initialPositionM: string;
  readonly initialVelocityMPerS: string;
  readonly accelerationMPerS2: string;
}

export type KinematicsParameterField = GLBInputField | GLBBInputField;

export type KinematicsParameterValidation =
  | {
      readonly valid: true;
      readonly parameters: GLBParameters | GLBBParameters;
    }
  | {
      readonly valid: false;
      readonly field: KinematicsParameterField;
      readonly code: GLBInputIssueCode | GLBBInputIssueCode;
    };

function parseDraftNumber(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

/** Validates UI drafts through the authoritative model-specific Physics validators. */
export function validateKinematicsParameterDraft(
  model: KinematicsParameterModel,
  draft: KinematicsParameterDraft,
): KinematicsParameterValidation {
  if (model === "glb") {
    const validation = validateGLBInput({
      parameters: {
        initialPositionM: parseDraftNumber(draft.initialPositionM),
        velocityMPerS: parseDraftNumber(draft.initialVelocityMPerS),
      },
      timeS: 0,
    });

    if (!validation.valid) {
      const issue = validation.issues[0];
      return {
        valid: false,
        field: issue?.field ?? "input",
        code: issue?.code ?? "invalid-shape",
      };
    }

    return { valid: true, parameters: validation.value.parameters };
  }

  const validation = validateGLBBInput({
    parameters: {
      initialPositionM: parseDraftNumber(draft.initialPositionM),
      initialVelocityMPerS: parseDraftNumber(draft.initialVelocityMPerS),
      accelerationMPerS2: parseDraftNumber(draft.accelerationMPerS2),
    },
    timeS: 0,
  });

  if (!validation.valid) {
    const issue = validation.issues[0];
    return {
      valid: false,
      field: issue?.field ?? "input",
      code: issue?.code ?? "invalid-shape",
    };
  }

  return { valid: true, parameters: validation.value.parameters };
}
