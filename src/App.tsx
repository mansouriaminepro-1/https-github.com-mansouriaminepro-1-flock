/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TopNav } from './components/TopNav';
import { CommunityView } from './components/CommunityView';

export default function App() {
  return (
    <div className="min-h-screen bg-flock-bg text-flock-text flex flex-col font-sans selection:bg-flock-accent/20 selection:text-flock-text">
      <TopNav />
      <main className="flex-1">
        <CommunityView />
      </main>
    </div>
  );
}
