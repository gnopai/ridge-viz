import { useEffect, useState, type FC } from 'react';
import Switch from 'react-switch';
import { Plot } from './Plot';
import type { RidgeResponse } from '../types';
import { PlotSelector } from './PlotSelector';
import { isNil } from 'lodash';

export interface ResponseDisplayProps {
  ridgeResponse: RidgeResponse | null;
}

export const ResponseDisplay: FC<ResponseDisplayProps> = ({ ridgeResponse }) => {
  const [currentResultIndex, setCurrentResultIndex] = useState<number | null>(null);
  const [showProcess, setShowProcess] = useState<boolean>(false);
  const [showModel, setShowModel] = useState<boolean>(false);

  useEffect(() => {
    setCurrentResultIndex(ridgeResponse?.results?.length ? 0 : null);
  }, [ridgeResponse]);

  const currentResult =
    ridgeResponse?.results?.length && !isNil(currentResultIndex) ? ridgeResponse.results[currentResultIndex] : null;

  const { ridgeFullPlot, ridgeProcessPlot, ridgeModelPlot, ridgeSamplesPlot } = currentResult || {};
  const plot =
    showProcess && showModel
      ? ridgeFullPlot
      : showProcess
        ? ridgeProcessPlot
        : showModel
          ? ridgeModelPlot
          : ridgeSamplesPlot;

  const mseSubtitle = currentResult?.runs ? `(${currentResult?.runs} runs)` : '';

  return (
    <div className="grid grid-cols-2 mb-4">
      <Plot title="Sample Ridge Regression" imgSrc={plot} />
      <Plot title={`Model MSE Breakdown ${mseSubtitle}`} imgSrc={currentResult?.msePlot} />
      <div className="flex flex-row justify-center items-center">
        <label className="block">
          <span className="text-sm relative bottom-2 pr-2">Process</span>
          <Switch onChange={(checked) => setShowProcess(checked)} checked={showProcess} />
        </label>
        <label className="block ml-6 ">
          <span className="text-sm relative bottom-2 pr-2">Model</span>
          <Switch onChange={(checked) => setShowModel(checked)} checked={showModel} />
        </label>
      </div>
      <PlotSelector
        results={ridgeResponse?.results}
        onSelect={setCurrentResultIndex}
        selectedIndex={currentResultIndex}
      />
    </div>
  );
};
