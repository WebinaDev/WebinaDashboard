<?php
/**
 * Guards Tailwind source coverage for module clients.
 *
 * Bug being guarded: client/src/index.css imported Tailwind without an @source for Modules/, so
 * Tailwind v4 never scanned module components. Their utilities were never emitted into the host
 * stylesheet, and the Basalam chat launcher rendered as an unstyled, colourless block in normal
 * flow (it looked "stuck at the top right") instead of a fixed orange circle bottom-left.
 *
 * Run: php scripts/test-module-tailwind-coverage.php
 *
 * @package WebinoDashboard
 */

declare(strict_types=1);

$root = dirname( __DIR__ );
$fail = 0;

function wdt_assert( bool $cond, string $label ): void {
	global $fail;
	if ( $cond ) {
		echo "  ok: {$label}\n";
		return;
	}
	++$fail;
	echo "  FAIL: {$label}\n";
}

$css_entry = (string) file_get_contents( $root . '/client/src/index.css' );

wdt_assert(
	(bool) preg_match( '/@source\s+"[^"]*Modules/', $css_entry ),
	'index.css registers Modules/ as a Tailwind source'
);

// The launcher must be styled by rules that actually ship, and pinned bottom-LEFT.
$build_css = $root . '/assets/dashboard-build/assets/index.css';
$built = is_file( $build_css ) ? (string) file_get_contents( $build_css ) : '';
if ( '' !== $built ) {

	wdt_assert( false !== strpos( $built, '#webino-basalam-chat-launcher' ), 'built CSS styles the chat launcher by id' );
	wdt_assert( (bool) preg_match( '/#webino-basalam-chat-launcher\{[^}]*left:\s*max\(/', $built ), 'launcher is pinned to the left edge' );
	wdt_assert( (bool) preg_match( '/#webino-basalam-chat-launcher\{[^}]*bottom:\s*max\(/', $built ), 'launcher is pinned to the bottom edge' );
	wdt_assert( false !== strpos( $built, 'ff5c35' ), 'launcher keeps the Basalam orange in the built CSS' );
	wdt_assert( false !== strpos( $built, 'rounded-full' ), 'launcher circle utility is emitted' );
} else {
	echo "  note: built CSS not present — run `npm run build` in client/ to cover the emitted-CSS checks\n";
}

// Every module component class must at least be reachable through the @source glob.
$dock = (string) file_get_contents( $root . '/Modules/basalam-module/client/components/BasalamChatDock.tsx' );
wdt_assert( false !== strpos( $dock, 'MessageCircle' ), 'launcher renders a chat icon' );
wdt_assert( false !== strpos( $dock, 'rounded-full' ), 'launcher uses a circular shape' );
wdt_assert( false !== strpos( $dock, 'bg-[#ff5c35]' ), 'launcher uses the Basalam orange background' );
wdt_assert( false !== strpos( $css_entry, 'env(safe-area-inset-left)' ), 'launcher respects the left safe area' );

// Behavioural contract of the launcher, guarded because these were the reported bugs.
wdt_assert( false === strpos( $dock, 'chatDockHint' ), 'no "the chat opens here" placeholder card' );
wdt_assert( false !== strpos( $dock, 'mountChatWidget' ), 'launcher mounts the real chat panel' );
wdt_assert( false !== strpos( $dock, 'dalan-chat-button' ), 'upstream duplicate launcher is removed' );
wdt_assert( false !== strpos( $dock, 'unmountChatWidget' ), 'panel can be closed again' );
wdt_assert( false === strpos( $dock, 'sessionStorage' ), 'closing does not hide the launcher forever' );
wdt_assert( false !== strpos( $dock, 'style_url' ), 'upstream stylesheet URL is used' );

$rest = (string) file_get_contents( $root . '/Modules/basalam-module/includes/class-webino-dashboard-rest-basalam.php' );
wdt_assert( false !== strpos( $rest, "'style_url'" ), 'chat token endpoint returns the stylesheet URL' );

echo $fail > 0 ? "\nFAILED: {$fail} assertion(s)\n" : "\nPASS: module Tailwind coverage\n";
exit( $fail > 0 ? 1 : 0 );
