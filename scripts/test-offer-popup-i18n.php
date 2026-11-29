<?php
/**
 * Asserts every user-visible string of the coupon/offer popup is translated.
 *
 * Bug being guarded: the "Move to the side" row of the next-coupon popup stayed English inside an
 * otherwise Persian UI, because the string had no entry in the fa_IR catalogue (and none in en_US).
 * A string added to the offer engine but never translated fails silently — it just renders English.
 *
 * Run: php scripts/test-offer-popup-i18n.php
 *
 * @package WebinoDashboard
 */

declare(strict_types=1);

$root = dirname( __DIR__ );
$fail = 0;

function wdt_assert( bool $cond, string $label, string $detail = '' ): void {
	global $fail;
	if ( $cond ) {
		echo "  ok: {$label}\n";
		return;
	}
	++$fail;
	echo "  FAIL: {$label}" . ( '' !== $detail ? " ({$detail})" : '' ) . "\n";
}

$engine = (string) file_get_contents( $root . '/includes/class-webino-dashboard-offer-engine.php' );

// Collect every gettext call in the offer engine.
preg_match_all( "/(?:__|_x|_n)\(\s*'((?:[^'\\\\]|\\\\.)*)'/", $engine, $m );
$strings = array_values( array_unique( $m[1] ) );
wdt_assert( count( $strings ) >= 20, 'offer engine exposes its popup strings', (string) count( $strings ) );

// `_x( 'Toman', 'context' )` keys its entry as "context\x04Toman".
preg_match_all( "/_x\(\s*'((?:[^'\\\\]|\\\\.)*)'\s*,\s*'((?:[^'\\\\]|\\\\.)*)'/", $engine, $xm );
$contextual = array();
foreach ( $xm[1] as $i => $text ) {
	$contextual[ $xm[2][ $i ] . "\x04" . $text ] = $text;
}

/**
 * Read a compiled catalogue through a pure-PHP reader so this works without the gettext extension.
 *
 * @param string $path .mo path.
 * @return array<string,string>
 */
function wdt_read_mo( string $path ): array {
	$data = (string) file_get_contents( $path );
	$head = unpack( 'Vmagic/Vrev/Vcount/Vkeytab/Vvaltab/Vhashsz/Vhashoff', substr( $data, 0, 28 ) );
	// PHP's unpack('V') can come back signed depending on the build, so compare unsigned.
	$magic = (int) ( $head['magic'] ?? 0 );
	if ( $magic < 0 ) {
		$magic += 4294967296;
	}
	if ( ! is_array( $head ) || 0x950412de !== $magic ) {
		return array();
	}
	$base = ( $head['hashsz'] > 0 || $head['hashoff'] > 0 ) ? $head['hashoff'] + $head['hashsz'] : 0;
	$out  = array();
	for ( $i = 0; $i < (int) $head['count']; $i++ ) {
		$k = unpack( 'Vlen/Voff', substr( $data, $head['keytab'] + $i * 8, 8 ) );
		$v = unpack( 'Vlen/Voff', substr( $data, $head['valtab'] + $i * 8, 8 ) );
		if ( ! is_array( $k ) || ! is_array( $v ) ) {
			continue;
		}
		$key = substr( $data, $base + $k['off'], $k['len'] );
		$val = substr( $data, $base + $v['off'], $v['len'] );
		$out[ $key ] = $val;
	}
	return $out;
}

/**
 * Load a catalogue, tolerating harnesses that run the script from a mirrored root.
 *
 * @param string $relative Path under the repo root.
 * @return array<string,string>
 */
function wdt_load_catalogue( string $relative ): array {
	$candidates = array(
		dirname( __DIR__ ) . '/' . $relative,
		__DIR__ . '/../' . $relative,
		dirname( (string) realpath( __FILE__ ) ) . '/../' . $relative,
	);
	foreach ( $candidates as $candidate ) {
		if ( is_file( $candidate ) ) {
			$read = wdt_read_mo( $candidate );
			if ( array() !== $read ) {
				return $read;
			}
		}
	}
	return array();
}

$fa = wdt_load_catalogue( 'languages/webino-dashboard-fa_IR.mo' );
wdt_assert( count( $fa ) > 100, 'fa_IR catalogue compiles and loads', (string) count( $fa ) );
wdt_assert( 'fa_IR' === ( preg_match( '/Language: ([a-zA-Z_]+)/', $fa[''] ?? '', $lm ) ? $lm[1] : '' ), 'fa_IR catalogue declares its language', substr( (string) ( $fa[''] ?? '' ), 0, 60 ) );

$untranslated = array();
foreach ( $strings as $s ) {
	if ( isset( $contextual[ $s ] ) || in_array( $s, $contextual, true ) ) {
		continue; // checked below with its context key
	}
	// A translation equal to the source (or missing entirely) means the popup shows English.
	if ( ! isset( $fa[ $s ] ) || '' === $fa[ $s ] || $fa[ $s ] === $s ) {
		$untranslated[] = $s;
	}
}
foreach ( $contextual as $key => $text ) {
	if ( ! isset( $fa[ $key ] ) || '' === $fa[ $key ] ) {
		$untranslated[] = $text;
	}
}
wdt_assert( array() === $untranslated, 'every offer popup string is translated to Persian', implode( ' | ', $untranslated ) );

// The row that regressed: the popup's "move to the side" action.
wdt_assert( isset( $fa['Move to the side'] ), 'the popup dock row label exists in the catalogue' );
wdt_assert( ! preg_match( '/[A-Za-z]/', $fa['Move to the side'] ?? 'x' ), 'the popup dock row label has no Latin characters', $fa['Move to the side'] ?? '' );
wdt_assert( isset( $fa['Minimize'] ), 'the popup minimize control exists in the catalogue' );

// English must still be complete for non-Persian visitors.
$en = wdt_load_catalogue( 'languages/webino-dashboard-en_US.mo' );
$missing_en = array();
foreach ( $strings as $s ) {
	if ( isset( $contextual[ $s ] ) || in_array( $s, $contextual, true ) ) {
		continue;
	}
	if ( ! isset( $en[ $s ] ) || '' === $en[ $s ] ) {
		$missing_en[] = $s;
	}
}
foreach ( $contextual as $key => $text ) {
	if ( ! isset( $en[ $key ] ) || '' === $en[ $key ] ) {
		$missing_en[] = $text;
	}
}
wdt_assert( array() === $missing_en, 'every offer popup string exists in en_US', implode( ' | ', $missing_en ) );

echo $fail > 0 ? "\nFAILED: {$fail} assertion(s)\n" : "\nPASS: offer popup i18n\n";
exit( $fail > 0 ? 1 : 0 );
