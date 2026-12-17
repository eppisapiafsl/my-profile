// Copyright 2024 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.
import '@testing-library/jest-dom';
import { render } from '@lynx-js/react/testing-library';
import { expect, test } from '@rstest/core';

import { App } from '../App';

test('App displays the portfolio projects', async () => {
  const { container } = render(<App />);
  const projectNames = Array.from(
    container.querySelectorAll('.project-name'),
    (element) => element.textContent,
  );

  for (const projectName of [
    'Digitel Mobile App',
    'Mercantil T Pago',
    'Voygo · Peru Travel Card',
    'my.Gallery',
    'Banca+',
    'BancaAmiga',
    'Kiraso',
    'Freddy’s',
    'Hinge Health',
    'BITA',
    'BitaCore',
  ]) {
    expect(projectNames).toContain(projectName);
  }
});
