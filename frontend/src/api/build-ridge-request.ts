import type { ParamRange, RidgeForm, RidgeRequest } from '../types';

export const buildRidgeRequest = ({ kernel, kernelParamRange, lambdaParamRange, runs }: RidgeForm): RidgeRequest => {
  const kernelParams = kernelParamRange ? expandParamRange(kernelParamRange) : [null];
  const lambdas = expandParamRange(lambdaParamRange);
  const staticFields = { kernelName: kernel.name, kernelParamName: kernel.paramName, runs };

  const configs = [];
  for (const lambda of lambdas) {
    for (const kernelParamValue of kernelParams) {
      configs.push({ ...staticFields, kernelParamValue, lambda });
    }
  }
  return { configs };
};

const expandParamRange = (paramRange: ParamRange) => {
  if (paramRange.count === 1) {
    return paramRange.type === 'linear' ? [paramRange.start] : [10 ** paramRange.start];
  }
  return paramRange.type === 'linear' ? buildLinearList(paramRange) : buildLogList(paramRange);
};

const buildLinearList = ({ start, end, count }: ParamRange): number[] => {
  const list: number[] = [];
  const step = (end - start) / (count - 1);
  for (let i = 0; i < count; i++) {
    list.push(start + i * step);
  }
  return list;
};

const buildLogList = (paramRange: ParamRange): number[] => {
  const exponents = buildLinearList(paramRange);
  return exponents.map((exp) => 10 ** exp);
};
