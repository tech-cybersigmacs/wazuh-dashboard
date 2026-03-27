"use strict";
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Progress = void 0;
const SECOND = 1000;
class Progress {
    getTotal() {
        return this.total;
    }
    getComplete() {
        return this.complete;
    }
    getPercent() {
        if (this.complete === undefined || this.total === undefined) {
            return 0;
        }
        return Math.round((this.complete / this.total) * 100);
    }
    isActive() {
        return !!this.loggingInterval;
    }
    activate(log) {
        if (this.loggingInterval) {
            throw new Error('Progress is already active');
        }
        // if the action takes longer than 10 seconds, log info about the transfer every 10 seconds
        this.loggingInterval = setInterval(() => {
            if (this.complete === undefined) {
                return;
            }
            if (this.total === undefined) {
                log.info('progress: %d', this.getComplete());
                return;
            }
            log.info('progress: %d/%d (%d%)', this.getComplete(), this.getTotal(), this.getPercent());
        }, 10 * SECOND);
    }
    deactivate() {
        if (!this.loggingInterval) {
            throw new Error('Progress is not active');
        }
        clearInterval(this.loggingInterval);
        this.loggingInterval = undefined;
    }
    addToTotal(n) {
        this.total = this.total === undefined ? n : this.total + n;
    }
    addToComplete(n) {
        this.complete = this.complete === undefined ? n : this.complete + n;
    }
}
exports.Progress = Progress;
//# sourceMappingURL=progress.js.map