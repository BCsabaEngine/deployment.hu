<?php
// Contact form endpoint, copied as-is into dist/ by the build. It hands the message to the host's own
// mail server with mail(), so it needs no credentials: never add any, this repository is public.
// ADDRESS is where messages arrive (and are sent from); the site itself shows COMPANY.email from src/config.ts.

declare(strict_types=1);

const ADDRESS = 'csaba@deployment.hu';
const SUBJECT = 'Megkeresés a deployment.hu oldalról';

function respond(int $status): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['ok' => $status === 200]);
    exit;
}

function field(string $name, int $maxLength): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value) || mb_strlen($value) > $maxLength) respond(422);
    return trim($value);
}

function singleLine(string $value): string
{
    return str_replace(["\r", "\n"], ' ', $value);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405);

// browsers send Origin with every POST: turn away forms hosted elsewhere
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== parse_url('//' . $_SERVER['HTTP_HOST'], PHP_URL_HOST)) respond(403);

// honeypot: people don't see this field, so anything in it (longer than 0) is a bot
field('hp_check', 0);

$name = singleLine(field('name', 200));
$email = field('email', 254);
$reason = singleLine(field('reason', 100));
$message = field('message', 10000);
if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(422);

// the recipient and every header except the validated Reply-To are fixed, so this can't relay spam to others
$sent = mail(
    ADDRESS,
    mb_encode_mimeheader(SUBJECT, 'UTF-8', 'B'),
    chunk_split(base64_encode("Név: $name\r\nE-mail: $email\r\nMiért keresel? $reason\r\n\r\n$message\r\n")),
    [
        'From' => ADDRESS,
        'Reply-To' => $email,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=utf-8',
        'Content-Transfer-Encoding' => 'base64',
    ],
    '-f' . ADDRESS,
);

respond($sent ? 200 : 500);
