import { useEffect, useState } from 'react';
import { sortBy } from 'lodash';
import { requestRidgePlots } from './api/ridge-plot';
import { getKernelConfigs } from './api/get-kernel-configs';
import { buildRidgeRequest } from './api/build-ridge-request';
import type { KernelConfig, RidgeResponse, RidgeForm } from './types';
import { InputForm } from './components/InputForm';
import { ResponseDisplay } from './components/ResponseDisplay';

function App() {
  const [ridgeResponse, setRidgeResponse] = useState<RidgeResponse | null>(null);
  const [kernelConfigs, setKernelConfigs] = useState<KernelConfig[]>([]);
  const [isWaiting, setIsWaiting] = useState<boolean>(false);

  useEffect(() => {
    if (kernelConfigs.length > 0) return;

    setIsWaiting(true);
    getKernelConfigs()
      .then((response) => {
        setKernelConfigs(response.kernelConfigs);
      })
      .finally(() => setIsWaiting(false));
  }, []);

  const onSubmit = (form: RidgeForm) => {
    const request = buildRidgeRequest(form);

    setIsWaiting(true);
    requestRidgePlots(request)
      .then((response) => {
        const sortedResponse = { ...response, results: sortBy(response.results, 'overallMSE') };
        setRidgeResponse(sortedResponse);
      })
      .finally(() => setIsWaiting(false));
  };

  return (
    <>
      <div className="flex flex-col items-center p-8">
        <h1 className="text-3xl font-bold">Ridge Viz</h1>
        <div className="flex flex-col items-center border-1 border-psu-light mx-20 my-10 p-8">
          <ResponseDisplay ridgeResponse={ridgeResponse} />
          <InputForm kernelConfigs={kernelConfigs} onSubmit={onSubmit} className="mt-2" />
        </div>
      </div>
      {isWaiting && <div className="absolute top-0 left-0 bg-gray-800 opacity-25 w-full h-full cursor-wait" />}
    </>
  );
}

export default App;
