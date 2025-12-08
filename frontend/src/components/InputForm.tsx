import { useEffect, useState, type FC } from 'react';
import type { KernelConfig, ParamRange, RidgeForm } from '../types';
import { KernelSelector } from './KernelSelector';
import { NumericInput } from './NumericInput';
import { ParamRangeSelector } from './ParamRangeSelector';

const defaultRange = (value: number | null): ParamRange | null => {
  if (value === null) return null;
  return { start: value, end: value, count: 1, type: 'linear' };
};

const ParamLabel: FC<{ label?: string | null }> = ({ label }) => (
  <div className="text-m self-center pr-2">{label? `${label}:` : ''}</div>
);

export interface InputFormProps {
  kernelConfigs: KernelConfig[];
  onSubmit: (form: RidgeForm) => void;
  className?: string;
}

export const InputForm: FC<InputFormProps> = ({ kernelConfigs, onSubmit, className = '' }) => {
  const [kernel, setKernel] = useState<KernelConfig | null>(null);
  const [kernelParamRange, setKernelParamRange] = useState<ParamRange | null>(null);
  const [lambdaParamRange, setlambdaParamRange] = useState<ParamRange>(defaultRange(1) as ParamRange);
  const [runs, setRuns] = useState<number>(10);

  const switchKernel = (kernel: KernelConfig | null) => {
    setKernel(kernel);
    setKernelParamRange(defaultRange(kernel?.paramValue || null));
  };

  const onFormSubmit = () => {
    if (!kernel) return;
    onSubmit({ kernel, kernelParamRange, lambdaParamRange, runs });
  };

  useEffect(() => {
    setKernel(kernelConfigs[0]);
    setKernelParamRange(defaultRange(kernelConfigs[0]?.paramValue));
  }, [kernelConfigs]);

  return (
    <div className={`flex flex-row items-center justify-center border-1 rounded-sm border-psu-light py-4 px-12 ${className}`}>
      <div className="grid grid-cols-[2fr_65px_2fr_1fr] gap-4 justify-center items-center">
        <KernelSelector kernelConfigs={kernelConfigs} onSelectKernel={switchKernel} />
        <ParamLabel label={kernel?.paramName}/>
        <ParamRangeSelector paramRange={kernelParamRange} onChange={setKernelParamRange} />
        <button
          className="row-span-2 min-w-24 h-9 ml-8 py-1 px-2 bg-psu-light hover:bg-psu-dark text-white rounded cursor-pointer"
          onClick={onFormSubmit}
        >
          Submit
        </button>
        <NumericInput label="simulations per model" value={runs} onChange={setRuns} />
        <ParamLabel label="lambda"/>
        <ParamRangeSelector label="lambda" paramRange={lambdaParamRange} onChange={setlambdaParamRange} />
      </div>
    </div>
  );
};
