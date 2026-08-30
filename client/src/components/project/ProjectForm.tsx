import { useMemo, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import { AUDIENCE_OPTIONS, TONE_OPTIONS } from '../../utils/constants';
import type { ProjectFormData } from '../../types/project';

interface ProjectFormProps {
  onSubmit: (data: ProjectFormData) => Promise<void> | void;
  initialValues?: Partial<ProjectFormData>;
  submitLabel?: string;
  isLoading?: boolean;
}

const initialState: ProjectFormData = {
  productName: '',
  description: '',
  audience: 'General',
  tone: 'Professional',
};

function ProjectForm({ onSubmit, initialValues, submitLabel = 'Generate Experience', isLoading = false }: ProjectFormProps) {
  const [values, setValues] = useState<ProjectFormData>({
    ...initialState,
    ...initialValues,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectFormData, string>>>({});

  const remainingChars = useMemo(() => 220 - values.description.length, [values.description.length]);

  const handleChange = (
    field: keyof ProjectFormData,
    value: string,
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof ProjectFormData, string>> = {};

    if (!values.productName.trim()) {
      nextErrors.productName = 'Product name is required.';
    }

    if (!values.description.trim()) {
      nextErrors.description = 'Description is required.';
    } else if (values.description.trim().length < 25) {
      nextErrors.description = 'Please add at least 25 characters.';
    }

    if (!values.audience.trim()) {
      nextErrors.audience = 'Choose a target audience.';
    }

    if (!values.tone.trim()) {
      nextErrors.tone = 'Choose a tone.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    await onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Product Name"
        name="productName"
        value={values.productName}
        onChange={(event) => handleChange('productName', event.target.value)}
        placeholder="Example: Nova Smartwatch"
        error={errors.productName}
      />

      <div>
        <Textarea
          label="Product Description"
          name="description"
          value={values.description}
          onChange={(event) => handleChange('description', event.target.value)}
          rows={5}
          maxLength={220}
          placeholder="Describe the product, value proposition, and what makes it stand out."
          error={errors.description}
        />
        <div className="mt-2 flex justify-end text-xs text-slate-500">
          {remainingChars} characters left
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Select label="Target Audience" name="audience" value={values.audience} onChange={(event) => handleChange('audience', event.target.value)} error={errors.audience}>
          {AUDIENCE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>

        <Select label="Tone" name="tone" value={values.tone} onChange={(event) => handleChange('tone', event.target.value)} error={errors.tone}>
          {TONE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      </div>

      <Button type="submit" variant="primary" loading={isLoading} icon={!isLoading ? <Sparkles size={16} /> : undefined} className="w-full justify-center sm:w-auto">
        {submitLabel}
        {!isLoading && <ArrowRight size={16} />}
      </Button>
    </form>
  );
}

export default ProjectForm;
